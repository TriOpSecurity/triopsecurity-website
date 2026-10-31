import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Card({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode
  className?: string
  interactive?: boolean
}) {
  return (
    <div
      className={cn(
        'surface p-6',
        interactive &&
          'transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-glow',
        className,
      )}
    >
      {children}
    </div>
  )
}
