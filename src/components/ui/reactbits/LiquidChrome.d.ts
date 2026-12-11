import type { CSSProperties, FC } from 'react'

/** Types for LiquidChrome.jsx (React Bits, kept as the original JS source). */
export interface LiquidChromeProps {
  color?: string
  speed?: number
  amplitude?: number
  frequencyX?: number
  frequencyY?: number
  detail?: number
  thickness?: number
  depth?: number
  roughness?: number
  exposure?: number
  interactive?: boolean
  rippleStrength?: number
  rippleSize?: number
  tilt?: number
  intro?: boolean
  lightMode?: boolean
  maxDevicePixelRatio?: number
  className?: string
  style?: CSSProperties
}

declare const LiquidChrome: FC<LiquidChromeProps>
export default LiquidChrome
