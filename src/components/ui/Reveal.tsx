import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  /** HTML element to render. */
  as?: 'div' | 'section' | 'li' | 'article'
  /**
   * When true, animate immediately on mount instead of on scroll-into-view.
   * Use for above-the-fold content so it is never gated behind an
   * IntersectionObserver callback.
   */
  immediate?: boolean
}

/**
 * Gentle reveal animation. Falls back to a static element when the user prefers
 * reduced motion, so content never depends on animation to be visible.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
  immediate = false,
}: RevealProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  const MotionTag = motion[as]
  const animateProps = immediate
    ? { animate: { opacity: 1, y: 0 } }
    : {
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
      }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      {...animateProps}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
