import { useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  /** HTML element to render. */
  as?: 'div' | 'section' | 'li' | 'article'
  /** Animate immediately on mount instead of on scroll-into-view. */
  immediate?: boolean
}

/**
 * Scroll-triggered reveal. Each element animates in the moment it enters the
 * viewport (not all at once on load), so content keeps animating all the way
 * down the page. `immediate` animates on mount instead — used for above-the-fold
 * content. Hard safety guarantee: content is never left invisible. Under
 * reduced-motion we add no animation at all, so the element renders at its
 * natural, fully-visible state; the same is true if JS never runs, since no
 * hidden initial state is set in markup.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 24,
          duration: 0.7,
          delay,
          ease: 'power3.out',
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 85%',
                  once: true,
                },
              }),
        })
      })

      return () => mm.revert()
    },
    { scope: ref },
  )

  const Tag = as
  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  )
}
