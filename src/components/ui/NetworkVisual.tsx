import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import emblem from '@/assets/logo-emblem.png'

/**
 * Abstract attack-surface / network visualization used in the hero, with the
 * TriOpSecurity emblem glowing at its core. Purely decorative.
 */
export function NetworkVisual() {
  const reduced = useReducedMotion()

  const nodes = [
    { cx: 200, cy: 70, r: 6 },
    { cx: 90, cy: 150, r: 5 },
    { cx: 310, cy: 140, r: 5 },
    { cx: 150, cy: 250, r: 5 },
    { cx: 270, cy: 250, r: 5 },
    { cx: 60, cy: 300, r: 4 },
    { cx: 350, cy: 300, r: 4 },
  ]
  const links: [number, number][] = [
    [0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [1, 5], [2, 6], [0, 3], [0, 4],
  ]

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        className="pointer-events-none absolute inset-0 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <svg viewBox="0 0 400 370" className="relative w-full" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9be23c" />
            <stop offset="1" stopColor="#2b6a1a" />
          </linearGradient>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#a6f000" stopOpacity="0.55" />
            <stop offset="1" stopColor="#63d019" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Concentric exposure rings */}
        {[150, 110, 70].map((r, i) => (
          <circle
            key={r}
            cx="200"
            cy="160"
            r={r}
            fill="none"
            stroke="url(#ring)"
            strokeOpacity={0.2 + i * 0.07}
            strokeWidth="1"
            strokeDasharray={i === 0 ? '3 6' : undefined}
          />
        ))}

        {/* Links */}
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].cx}
            y1={nodes[a].cy}
            x2={nodes[b].cx}
            y2={nodes[b].cy}
            stroke="#63d019"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        ))}

        {/* Nodes */}
        {nodes.map((n, i) =>
          reduced ? (
            <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill="#9be23c" fillOpacity="0.9" />
          ) : (
            <motion.circle
              key={i}
              cx={n.cx}
              cy={n.cy}
              r={n.r}
              fill="#9be23c"
              initial={{ opacity: 0.45 }}
              animate={{ opacity: [0.45, 0.95, 0.45] }}
              transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          ),
        )}

        {/* Core glow + brand emblem */}
        <circle cx="200" cy="160" r="70" fill="url(#coreGlow)" />
        <image href={emblem} x="150" y="112" width="100" height="96" />
      </svg>
    </div>
  )
}
