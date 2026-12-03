import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex whitespace-nowrap items-center justify-center gap-2 font-medium rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-ink-950 hover:bg-accent-soft font-semibold shadow-[0_10px_24px_-14px_rgba(0,0,0,0.9)]',
  secondary:
    'border border-line bg-ink-800/60 text-slate-100 hover:border-accent/50 hover:text-white',
  ghost: 'text-slate-200 hover:text-accent-soft',
}

const sizes: Record<Size, string> = {
  sm: 'text-sm px-3.5 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-base px-6 py-3',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

type ButtonAsLink = CommonProps & { to: string; href?: never }
type ButtonAsAnchor = CommonProps & {
  href: string
  to?: never
  external?: boolean
}
type ButtonAsButton = CommonProps & {
  to?: never
  href?: never
  onClick?: () => void
  type?: 'button' | 'submit'
}

export type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props
  const classes = cn(base, variants[variant], sizes[size], className)

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    const ext = props.external ?? props.href.startsWith('http')
    return (
      <a
        href={props.href}
        className={classes}
        {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }

  const btn = props as ButtonAsButton
  return (
    <button type={btn.type ?? 'button'} onClick={btn.onClick} className={classes}>
      {children}
    </button>
  )
}
