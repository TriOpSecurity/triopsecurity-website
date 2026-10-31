import { Link } from 'react-router-dom'
import { company } from '@/data/company'
import { cn } from '@/lib/cn'

interface LogoProps {
  className?: string
  /** Render as a plain mark (no link) when used inside other links. */
  asLink?: boolean
  showText?: boolean
}

/**
 * Text-based wordmark with a geometric tri-node shield symbol.
 * Uses currentColor where possible so it adapts to dark and light surfaces.
 */
export function Logo({ className, asLink = true, showText = true }: LogoProps) {
  const content = (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        viewBox="0 0 64 64"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
        role="img"
      >
        <defs>
          <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5fd0fb" />
            <stop offset="1" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
        <path
          d="M32 7l20 7v15c0 12.5-8.4 23.5-20 26.5C20.4 52.5 12 41.5 12 29V14l20-7z"
          fill="none"
          stroke="url(#logo-grad)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="24" r="3.4" fill="url(#logo-grad)" />
        <circle cx="23" cy="39" r="3.4" fill="url(#logo-grad)" />
        <circle cx="41" cy="39" r="3.4" fill="url(#logo-grad)" />
        <path
          d="M32 24L23 39M32 24l9 15M23 39h18"
          stroke="url(#logo-grad)"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>
      {showText && (
        <span className="text-lg font-bold tracking-tight text-slate-50">
          TriOp<span className="text-accent-soft">Security</span>
        </span>
      )}
    </span>
  )

  if (!asLink) return content

  return (
    <Link to="/" aria-label={`${company.name} — home`} className="inline-flex">
      {content}
    </Link>
  )
}
