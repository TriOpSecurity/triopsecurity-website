import { lazy, Suspense, useEffect, useRef } from 'react'
import { ArrowRight, CalendarCheck } from 'lucide-react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { mailto } from '@/data/company'
import { Button } from '@/components/ui/Button'
import { isIntroPlaying, onIntroDone } from '@/lib/intro'
import emblem from '@/assets/logo-emblem.png'

// WebGL effect (pulls in ogl) loads as its own chunk after the hero renders.
const ElectricLogo = lazy(() => import('@/components/ui/reactbits/ElectricLogo'))

const demoHref = mailto('general', 'Demo request')

/**
 * Split home hero over the site-wide chrome background: headline and actions on
 * the left; on the right the large emblem as a glowing coin that turns on its own
 * and can be spun by dragging.
 * The entrance waits for the logo intro to finish so the two never play over
 * each other.
 */
export function Hero() {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // When the boot intro plays, its logo flies onto the hero logo, so the hero logo
        // itself doesn't need an entrance of its own.
        const logoArrivesFromIntro = isIntroPlaying()
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
        tl.from('.hero-line', { yPercent: 105, duration: 1.1, stagger: 0.09 })
          .from('.hero-fade', { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.08 }, '-=0.75')
        if (!logoArrivesFromIntro) {
          tl.from(
            '.hero-orb',
            { autoAlpha: 0, scale: 0.92, filter: 'blur(12px)', duration: 1.4 },
            0.1,
          )
        }
        const stop = onIntroDone(() => tl.play())
        return () => {
          stop()
          tl.kill()
        }
      })
      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section
      ref={scope}
      className="relative isolate overflow-hidden border-b border-line"
      aria-labelledby="hero-title"
    >
      {/* The site-wide chrome background shows through; this only darkens the text side. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#05070a]/70 via-[#05070a]/35 to-transparent"
        aria-hidden="true"
      />

      <div className="container-page grid min-h-[calc(100svh-72px)] content-center items-center gap-8 py-12 sm:gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-[4vw] lg:py-20">
        <div>
          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,5.2vw,6rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-50"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block">We Don't Break In.</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block text-accent">We Break Through.</span>
            </span>
          </h1>

          <p className="hero-fade mt-7 max-w-[54ch] text-lg leading-relaxed text-slate-400 lg:text-xl">
            We're an offensive-security team. We test web apps, APIs and networks by hand,
            and we build our own tools to do it better.
          </p>

          <div className="hero-fade mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            {demoHref ? (
              <Button href={demoHref} size="lg" className="px-7 py-4 text-lg">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Book a demo
              </Button>
            ) : (
              <Button to="/contact" size="lg" className="px-7 py-4 text-lg">
                Book a demo
              </Button>
            )}
            <Button to="/services" variant="secondary" size="lg" className="px-7 py-4 text-lg">
              Our services <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* The emblem, large, filling the right column (above the headline on phones).
            A coin: turns left-right on its own; drag to spin it. */}
        <div data-hero-logo className="hero-orb relative order-first mx-auto grid aspect-square w-72 place-items-center [perspective:1100px] sm:w-96 lg:order-none lg:w-[min(38vw,600px)]">
          <TiltLogo />
        </div>
      </div>
    </section>
  )
}

/**
 * The hero emblem as a 3D object you turn by hand, like a globe. It never moves
 * on its own and ignores hovering and plain clicks: dragging rotates it live in
 * the direction of the drag (sideways turns it, up/down tips it); on release it
 * coasts briefly with the drag's momentum and stays where it stops.
 * Rotations are applied in screen space, so a drag always turns it the way the
 * pointer moves, whatever its current orientation. On touch screens vertical
 * swipes still scroll the page, so there it turns sideways only. No momentum for
 * prefers-reduced-motion; nothing while the boot intro is landing on it.
 */
/** Depth of the coin (px) and the z positions of its edge layers. */
const THICKNESS = 14
const EDGE_LAYERS = Array.from({ length: 8 }, (_, i) => -THICKNESS / 2 + ((i + 0.5) * THICKNESS) / 8)

/**
 * The hero emblem as a coin with an electric glow. It turns only around its
 * vertical axis:
 * - idle: one full turn left to right, a pause, one full turn right to left, repeat;
 * - drag sideways (mouse or touch) to spin it live; on release it coasts with the
 *   drag's momentum, settles facing front, and the idle turns resume.
 * No hover effects. Idle turns wait for the boot intro to land on the logo and
 * are off for prefers-reduced-motion (dragging still works there).
 */
function TiltLogo() {
  const spinRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = spinRef.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const DEG_PER_PX = 0.6
    const FRICTION = 0.94 // per 60 fps frame
    const RESUME_AFTER = 1.6 // seconds of rest before idle turns start again

    // Idle: full turn one way, pause, full turn back the other way.
    const idle = gsap.timeline({ paused: true, repeat: -1, delay: 0.6 })
    idle
      .fromTo(el, { rotationY: 0 }, { rotationY: 360, duration: 2.6, ease: 'power2.inOut' })
      .set(el, { rotationY: 0 })
      .fromTo(el, { rotationY: 0 }, { rotationY: -360, duration: 2.6, ease: 'power2.inOut' }, '+=1.4')
      .set(el, { rotationY: 0 })
      .to({}, { duration: 1.4 })
    let resumeCall: gsap.core.Tween | null = null
    const resumeIdle = (after: number) => {
      if (reduce) return
      resumeCall?.kill()
      resumeCall = gsap.delayedCall(after, () => idle.restart())
    }
    const stopIntro = onIntroDone(() => resumeIdle(0.8))

    let dragging = false
    let pointerId = -1
    let angle = 0
    let lastX = 0
    let lastT = 0
    let velocity = 0 // degrees per ms
    let raf = 0
    let prevFrame = 0

    /** Ease to the front-facing angle nearest the current one, then idle again. */
    const settle = () => {
      const front = Math.round(angle / 360) * 360
      gsap.to(el, {
        rotationY: front,
        duration: Math.min(1.2, Math.max(0.35, Math.abs(front - angle) / 200)),
        ease: 'power2.out',
        onComplete: () => {
          angle = 0
          gsap.set(el, { rotationY: 0 })
          resumeIdle(RESUME_AFTER)
        },
      })
    }

    const coast = (now: number) => {
      const dt = prevFrame ? Math.min(50, now - prevFrame) : 16
      prevFrame = now
      angle += velocity * dt
      gsap.set(el, { rotationY: angle })
      velocity *= Math.pow(FRICTION, dt / 16.7)
      if (Math.abs(velocity) > 0.08) raf = requestAnimationFrame(coast)
      else {
        raf = 0
        settle()
      }
    }

    const onDown = (e: PointerEvent) => {
      if (isIntroPlaying() || (e.pointerType === 'mouse' && e.button !== 0)) return
      dragging = true
      pointerId = e.pointerId
      el.setPointerCapture(e.pointerId)
      idle.pause()
      resumeCall?.kill()
      cancelAnimationFrame(raf)
      raf = 0
      gsap.killTweensOf(el)
      angle = Number(gsap.getProperty(el, 'rotationY')) || 0
      lastX = e.clientX
      lastT = e.timeStamp
      velocity = 0
      el.classList.add('cursor-grabbing')
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return
      const dx = e.clientX - lastX
      if (Math.abs(dx) > 160) return // ignore a glitchy jump in one event
      const dt = Math.max(1, e.timeStamp - lastT)
      angle += dx * DEG_PER_PX
      velocity = velocity * 0.6 + ((dx * DEG_PER_PX) / dt) * 0.4
      lastX = e.clientX
      lastT = e.timeStamp
      gsap.set(el, { rotationY: angle })
    }
    const onUp = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return
      dragging = false
      el.classList.remove('cursor-grabbing')
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
      const thrown = !reduce && e.timeStamp - lastT < 80
      velocity = thrown ? Math.max(-2, Math.min(2, velocity)) : 0
      if (Math.abs(velocity) > 0.08) {
        prevFrame = 0
        raf = requestAnimationFrame(coast)
      } else settle()
    }

    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    return () => {
      stopIntro()
      cancelAnimationFrame(raf)
      resumeCall?.kill()
      idle.kill()
      gsap.killTweensOf(el)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <div
      ref={spinRef}
      className="relative grid w-[88%] cursor-grab touch-pan-y select-none place-items-center [transform-style:preserve-3d]"
    >
      {/* Electric lightning (no outer glow), traced from the emblem's outline. It sits in the middle of the
          coin and turns with it; the emblem is symmetric, so it reads the same from
          behind. The box is much larger than the coin so the glow fades out before
          its edges (scale 0.47 keeps the traced outline on the emblem). */}
      <div className="pointer-events-none absolute -inset-[45%]">
        <Suspense fallback={null}>
          <ElectricLogo
            src={emblem}
            color="#eaffd6"
            glowColor="#63d019"
            scale={0.47}
            glow={0}
            intensity={1.8}
            thickness={2}
            strands={4}
            bend={0.6}
            crackle={1.5}
            arcs={1}
            speed={2.5}
            interactive
          />
        </Suspense>
      </div>
      {/* Coin edge: darkened copies stacked through the thickness. */}
      {EDGE_LAYERS.map((z) => (
        <img
          key={z}
          src={emblem}
          alt=""
          className="pointer-events-none absolute inset-0 w-full brightness-[0.32]"
          style={{ transform: `translateZ(${z}px)` }}
          draggable={false}
          decoding="async"
        />
      ))}
      <img
        data-hero-logo-img
        src={emblem}
        alt=""
        className="pointer-events-none relative w-full [backface-visibility:hidden]"
        style={{ transform: `translateZ(${THICKNESS / 2}px)` }}
        draggable={false}
        decoding="async"
      />
      {/* Back face, so the coin reads correctly when turned around. */}
      <img
        src={emblem}
        alt=""
        className="pointer-events-none absolute inset-0 w-full [backface-visibility:hidden]"
        style={{ transform: `rotateY(180deg) translateZ(${THICKNESS / 2}px)` }}
        draggable={false}
        decoding="async"
      />
    </div>
  )
}
