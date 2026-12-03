import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface StatRingProps {
  value: number
  suffix?: string
  /** How much of the ring is drawn, 0–1. */
  fill?: number
}

const R = 46
const C = 2 * Math.PI * R

/**
 * A ring that draws in while its number counts up, once, when it scrolls
 * into view. With reduced motion it renders in its final state.
 */
export function StatRing({ value, suffix = '', fill = 1 }: StatRingProps) {
  const scope = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)
  const arc = useRef<SVGCircleElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const counter = { v: 0 }
        const tl = gsap.timeline({
          scrollTrigger: { trigger: scope.current, start: 'top 85%', once: true },
          defaults: { duration: 1.6, ease: 'power3.out' },
        })
        tl.fromTo(arc.current, { strokeDashoffset: C }, { strokeDashoffset: C * (1 - fill) })
        tl.to(
          counter,
          {
            v: value,
            onUpdate: () => {
              if (num.current) num.current.textContent = String(Math.round(counter.v))
            },
          },
          0,
        )
      })
      return () => mm.revert()
    },
    { scope },
  )

  return (
    <div ref={scope} className="relative grid aspect-square w-36 place-items-center lg:w-40">
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeWidth="3" className="text-ink-800" />
        <circle
          ref={arc}
          cx="50"
          cy="50"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - fill)}
          className="text-accent"
        />
      </svg>
      <p
        className={
          String(value).length + suffix.length > 2
            ? 'relative text-3xl font-extrabold tracking-[-0.04em] text-slate-50 lg:text-4xl'
            : 'relative text-4xl font-extrabold tracking-[-0.04em] text-slate-50 lg:text-5xl'
        }
      >
        <span ref={num}>{value}</span>
        {suffix && <span className="text-2xl text-accent-soft lg:text-3xl">{suffix}</span>}
      </p>
    </div>
  )
}
