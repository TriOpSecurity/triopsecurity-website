import type { CSSProperties, FC, ReactNode } from 'react'

/** Types for PixelCard.jsx (React Bits, kept as the original JS source). */
export interface PixelCardProps {
  variant?: 'default' | 'blue' | 'yellow' | 'pink'
  colors?: string | string[]
  glowColor?: string
  gap?: number
  pixelSize?: number
  speed?: number
  shape?: 'square' | 'circle' | 'diamond'
  origin?: 'center' | 'pointer'
  revealDuration?: number
  spotlight?: number
  glow?: number
  opacity?: number
  fade?: number
  trigger?: 'hover' | 'click' | 'always'
  clickPulse?: boolean
  intro?: boolean
  introDelay?: number
  noFocus?: boolean
  theme?: 'dark' | 'light'
  radius?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

declare const PixelCard: FC<PixelCardProps>
export default PixelCard
