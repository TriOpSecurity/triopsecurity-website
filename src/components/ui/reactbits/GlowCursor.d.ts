import type { CSSProperties, FC, HTMLAttributes, ReactNode } from 'react'

/** Types for GlowCursor.jsx (React Bits, kept as the original JS source). */
export interface GlowCursorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  color?: string
  secondaryColor?: string
  intensity?: number
  trailWidth?: number
  linger?: number
  glow?: number
  hotspot?: number
  followSpeed?: number
  grain?: number
  clickBurst?: boolean
  quality?: 'low' | 'medium' | 'high'
  theme?: 'dark' | 'light'
  blendMode?: CSSProperties['mixBlendMode']
  maxDevicePixelRatio?: number
  enabled?: boolean
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

declare const GlowCursor: FC<GlowCursorProps>
export default GlowCursor
