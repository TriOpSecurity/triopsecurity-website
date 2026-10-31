import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Abstract attack-surface / network visualization used in the hero.
 * Purely decorative — hidden from assistive technology.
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
          <radialGradient id="core" cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="1" stopColor="#0ea5e9" stopOpacity="0.2" />
          </radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5fd0fb" />
            <stop offset="1" stopColor="#1e6a8e" />
          </linearGradient>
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
            strokeOpacity={0.18 + i * 0.07}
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
            stroke="#38bdf8"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        ))}

        {/* Nodes */}
        {nodes.map((n, i) =>
          reduced ? (
            <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill="#5fd0fb" fillOpacity="0.85" />
          ) : (
            <motion.circle
              key={i}
              cx={n.cx}
              cy={n.cy}
              r={n.r}
              fill="#5fd0fb"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: [0.4, 0.95, 0.4] }}
              transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          ),
        )}

        {/* Core */}
        <circle cx="200" cy="160" r="26" fill="url(#core)" />
        <circle cx="200" cy="160" r="26" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
        <path
          d="M200 146l10 3.5v7c0 6-4 11.3-10 13-6-1.7-10-7-10-13v-7l10-3.5z"
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
