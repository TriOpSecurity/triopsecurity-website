import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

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
 * Gentle reveal animation with a hard safety guarantee: content is never left
 * invisible. It animates in when scrolled into view, but a short fallback timer
 * reveals it regardless, so the site never depends on the IntersectionObserver
 * (or on animation at all) to communicate information.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
  immediate = false,
}: RevealProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [fallback, setFallback] = useState(false)

  // Safety net: if the observer hasn't reported this element in view shortly
  // after mount, reveal it anyway so content can never get stuck hidden.
  useEffect(() => {
    const t = window.setTimeout(() => setFallback(true), 900)
    return () => window.clearTimeout(t)
  }, [])

  if (reduced) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  const show = immediate || inView || fallback
  const MotionTag = motion[as]

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
