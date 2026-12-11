import { useEffect, useRef } from 'react'

/**
 * A white network-mesh globe on a solid dark sphere, with a pulse that travels
 * hop by hop along the network's links. Drawn on one 2D canvas: sphere body,
 * far-side mesh, then near-side mesh. Anything meant to sit "in front" of the
 * globe (the logo) is layered over the canvas by the caller.
 *
 * Pauses off-screen and in background tabs; holds a still frame for
 * prefers-reduced-motion.
 */

type Vec = [number, number, number]

const NEIGHBOURS = 4 // links per node (to its nearest neighbours)
const CLUSTERS = 14 // dense patches, like continents
const HOP_TIME = 0.085 // seconds for the pulse to cross one link
const PULSE_EVERY = 4.2 // seconds between pulses
const PULSE_HOPS = 26 // how far a pulse travels before fading
const SPIN = 0.07 // radians per second
const TILT = -0.28 // fixed forward tilt, radians

/** Small deterministic PRNG so the mesh is the same on every load. */
function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const norm = (v: Vec): Vec => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / l, v[1] / l, v[2] / l]
}
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** Random nodes on the sphere: part spread evenly, part bunched into clusters. */
function makeNodes(rand: () => number, count: number): Vec[] {
  const randomPoint = (): Vec => {
    const z = rand() * 2 - 1
    const a = rand() * Math.PI * 2
    const r = Math.sqrt(1 - z * z)
    return [Math.cos(a) * r, z, Math.sin(a) * r]
  }
  const centres = Array.from({ length: CLUSTERS }, randomPoint)
  const nodes: Vec[] = []
  for (let i = 0; i < count; i++) {
    if (rand() < 0.45) {
      nodes.push(randomPoint())
    } else {
      const c = centres[Math.floor(rand() * centres.length)]
      const spread = 0.08 + rand() * 0.18
      nodes.push(
        norm([
          c[0] + (rand() - 0.5) * spread * 2,
          c[1] + (rand() - 0.5) * spread * 2,
          c[2] + (rand() - 0.5) * spread * 2,
        ]),
      )
    }
  }
  return nodes
}

/** Link every node to its nearest neighbours; returns edges and an adjacency list. */
function makeMesh(nodes: Vec[]) {
  const adj: number[][] = nodes.map(() => [])
  const edges: [number, number][] = []
  const seen = new Set<number>()
  const link = (i: number, j: number) => {
    const key = i < j ? i * 100000 + j : j * 100000 + i
    if (seen.has(key)) return
    seen.add(key)
    edges.push([i, j])
    adj[i].push(j)
    adj[j].push(i)
  }
  nodes.forEach((p, i) => {
    const near: { j: number; d: number }[] = []
    nodes.forEach((q, j) => {
      if (j === i) return
      const d = dot(p, q)
      if (near.length < NEIGHBOURS) {
        near.push({ j, d })
        near.sort((a, b) => b.d - a.d)
      } else if (d > near[NEIGHBOURS - 1].d) {
        near[NEIGHBOURS - 1] = { j, d }
        near.sort((a, b) => b.d - a.d)
      }
    })
    for (const { j } of near) link(i, j)
  })
  // A few longer links, like backbone routes, so pulses can jump between clusters.
  const rand = rng(99)
  for (let k = 0; k < 60; k++) {
    const a = Math.floor(rand() * nodes.length)
    const b = Math.floor(rand() * nodes.length)
    if (a !== b && dot(nodes[a], nodes[b]) > 0.6) link(a, b)
  }
  return { edges, adj }
}

/** Hop count from `origin` to every node (breadth-first), -1 beyond PULSE_HOPS. */
function hopsFrom(origin: number, adj: number[][]): Int16Array {
  const hops = new Int16Array(adj.length).fill(-1)
  hops[origin] = 0
  const queue = [origin]
  for (let qi = 0; qi < queue.length; qi++) {
    const n = queue[qi]
    if (hops[n] >= PULSE_HOPS) continue
    for (const m of adj[n]) {
      if (hops[m] !== -1) continue
      hops[m] = hops[n] + 1
      queue.push(m)
    }
  }
  return hops
}

export function NetworkGlobe({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!wrap || !canvas || !ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rand = rng(11)
    // Fewer nodes on small globes (phones): same look, far less work.
    const startSize = wrap.getBoundingClientRect().width
    const nodes = makeNodes(rand, startSize < 520 ? 900 : 2400)
    const { edges, adj } = makeMesh(nodes)
    const sx = new Float32Array(nodes.length) // projected x
    const sy = new Float32Array(nodes.length) // projected y
    const sz = new Float32Array(nodes.length) // depth, -1 back .. 1 front
    const lit = new Float32Array(nodes.length) // pulse brightness per node


    let size = 0
    let dpr = 1
    let spin = 0.9
    let tiltX = 0
    let tiltY = 0
    let targetX = 0
    let targetY = 0
    let t = 0
    let last = 0
    let raf = 0
    let visible = true
    let pulse: { hops: Int16Array; start: number } = { hops: new Int16Array(nodes.length).fill(-1), start: -100 }
    let nextPulse = 0.6

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      size = Math.max(1, Math.min(rect.width, rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(size * dpr)
      canvas.height = Math.round(size * dpr)
      canvas.style.width = `${size}px`
      canvas.style.height = `${size}px`
      if (!raf) draw()
    }

    const project = () => {
      const R = size * 0.49
      const c = size / 2
      const ay = spin + tiltY
      const ax = TILT + tiltX
      const cy = Math.cos(ay)
      const syn = Math.sin(ay)
      const cx = Math.cos(ax)
      const sxn = Math.sin(ax)
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i]
        const x1 = p[0] * cy + p[2] * syn
        const z1 = -p[0] * syn + p[2] * cy
        sx[i] = c + x1 * R
        sy[i] = c - (p[1] * cx - z1 * sxn) * R
        sz[i] = p[1] * sxn + z1 * cx
      }
    }

    const updatePulse = () => {
      const age = t - pulse.start
      for (let i = 0; i < nodes.length; i++) {
        const h = pulse.hops[i]
        if (h < 0) {
          lit[i] = 0
          continue
        }
        // Each node flares as the wave reaches it, then fades; far hops are dimmer.
        const since = age - h * HOP_TIME
        lit[i] = since < 0 ? 0 : Math.exp(-since * 2.2) * (1 - h / (PULSE_HOPS + 2))
      }
    }

    const draw = () => {
      const R = size * 0.49
      const c = size / 2
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)
      project()

      // Edges are grouped into brightness buckets and stroked as one path per bucket:
      // thousands of lines become a dozen draw calls.
      const BUCKETS = 12
      const drawEdges = (front: boolean) => {
        const paths: Path2D[] = Array.from({ length: BUCKETS }, () => new Path2D())
        const used = new Uint8Array(BUCKETS)
        const hot: [number, number, number][] = []
        for (const [a, b] of edges) {
          const za = sz[a]
          const zb = sz[b]
          if (front ? za < 0 || zb < 0 : za >= 0 && zb >= 0) continue
          // Lines seen edge-on near the rim are brighter, which outlines the globe.
          const zm = (za + zb) / 2
          const base = front ? 0.16 + (1 - zm) * 0.2 : 0.05
          const glow = Math.min(lit[a], lit[b]) * (front ? 1 : 0.3)
          if (glow > 0.12) hot.push([a, b, glow])
          if (base < 0.01) continue
          const bucket = Math.min(BUCKETS - 1, Math.floor((base / 0.36) * BUCKETS))
          paths[bucket].moveTo(sx[a], sy[a])
          paths[bucket].lineTo(sx[b], sy[b])
          used[bucket] = 1
        }
        ctx.lineWidth = 0.6
        for (let i = 0; i < BUCKETS; i++) {
          if (!used[i]) continue
          ctx.strokeStyle = `rgba(255,255,255,${((i + 0.5) / BUCKETS) * 0.36})`
          ctx.stroke(paths[i])
        }
        // The pulse path on top, brighter and thicker.
        ctx.lineWidth = 1.3
        for (const [a, b, glow] of hot) {
          ctx.strokeStyle = `rgba(255,255,255,${Math.min(1, 0.15 + glow * 0.85)})`
          ctx.beginPath()
          ctx.moveTo(sx[a], sy[a])
          ctx.lineTo(sx[b], sy[b])
          ctx.stroke()
        }
      }
      const drawNodes = (front: boolean) => {
        for (let i = 0; i < nodes.length; i++) {
          if (front !== sz[i] >= 0) continue
          const glow = lit[i] * (front ? 1 : 0.3)
          const alpha = (front ? 0.35 + (1 - sz[i]) * 0.3 : 0.08) + glow * 0.75
          if (alpha < 0.02) continue
          const r = (front ? 0.75 : 0.5) + glow * 1.9
          if (glow > 0.2) {
            ctx.beginPath()
            ctx.arc(sx[i], sy[i], r * 3.2, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(255,255,255,${0.12 * glow})`
            ctx.fill()
          }
          ctx.beginPath()
          ctx.arc(sx[i], sy[i], r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255,255,255,${Math.min(1, alpha)})`
          ctx.fill()
        }
      }

      // Solid dark sphere body, so the globe sits on top of the page background.
      const body = ctx.createRadialGradient(c - R * 0.3, c - R * 0.35, R * 0.1, c, c, R)
      body.addColorStop(0, '#11161c')
      body.addColorStop(1, '#05070a')
      ctx.beginPath()
      ctx.arc(c, c, R, 0, Math.PI * 2)
      ctx.fillStyle = body
      ctx.fill()

      // Soft white rim light.
      const rim = ctx.createRadialGradient(c, c, R * 0.82, c, c, R * 1.04)
      rim.addColorStop(0, 'rgba(255,255,255,0)')
      rim.addColorStop(0.85, 'rgba(255,255,255,0.045)')
      rim.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = rim
      ctx.fillRect(0, 0, size, size)

      drawEdges(false)
      drawNodes(false)

      drawEdges(true)
      drawNodes(true)
    }

    const frame = (now: number) => {
      raf = 0
      if (!visible || document.hidden) {
        last = 0
        return
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      t += dt
      spin += SPIN * dt
      tiltX += (targetX - tiltX) * (1 - Math.exp(-dt * 3))
      tiltY += (targetY - tiltY) * (1 - Math.exp(-dt * 3))
      if (t >= nextPulse) {
        // Start from a node on the near side, away from the logo, so the path is seen.
        project()
        const c = size / 2
        const candidates: number[] = []
        for (let i = 0; i < nodes.length; i++) {
          if (sz[i] > 0.4 && Math.hypot(sx[i] - c, sy[i] - c) > size * 0.18) candidates.push(i)
        }
        const origin = candidates.length ? candidates[Math.floor(rand() * candidates.length)] : 0
        pulse = { hops: hopsFrom(origin, adj), start: t }
        nextPulse = t + PULSE_EVERY
      }
      updatePulse()
      draw()
      raf = requestAnimationFrame(frame)
    }
    const start = () => {
      if (!reduce && !raf && visible && !document.hidden) raf = requestAnimationFrame(frame)
    }

    const onPointer = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect()
      targetY = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / rect.width)) * 0.3
      targetX = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / rect.height)) * 0.2
    }

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      start()
    })
    io.observe(wrap)
    const onVisibility = () => start()
    document.addEventListener('visibilitychange', onVisibility)
    if (!reduce) window.addEventListener('pointermove', onPointer, { passive: true })
    resize()
    start()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} className="block" aria-hidden="true" />
    </div>
  )
}
