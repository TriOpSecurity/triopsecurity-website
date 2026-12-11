import type { FC, HTMLAttributes } from 'react'

/** Types for Threads.jsx (React Bits, kept as the original JS source). */
export interface ThreadsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  color?: string | number[]
  accentColor?: string | number[]
  lineCount?: number
  thickness?: number
  softness?: number
  amplitude?: number
  distance?: number
  waves?: number
  speed?: number
  split?: number
  fray?: number
  angle?: number
  taper?: number
  brightness?: number
  parting?: number
  enableMouseInteraction?: boolean
  fade?: number
  opacity?: number
  seed?: number
  paused?: boolean
  className?: string
}

declare const Threads: FC<ThreadsProps>
export default Threads
