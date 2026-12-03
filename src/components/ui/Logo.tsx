import { Link } from 'react-router-dom'
import { company } from '@/data/company'
import { cn } from '@/lib/cn'
import wordmark from '@/assets/logo-wordmark.png'
import emblem from '@/assets/logo-emblem.png'

interface LogoProps {
  className?: string
  /** Render as a plain mark (no link) when nested inside other links. */
  asLink?: boolean
  /** 'wordmark' = full horizontal lockup; 'emblem' = icon only. */
  variant?: 'wordmark' | 'emblem'
  /** Marks the navbar logo as the landing spot for the animated intro. */
  introTarget?: boolean
}

/**
 * Official TriOpSecurity logo. Uses the supplied brand artwork (transparent
 * PNG) so it renders identically across the site on dark backgrounds.
 */
export function Logo({ className, asLink = true, variant = 'wordmark', introTarget = false }: LogoProps) {
  const src = variant === 'emblem' ? emblem : wordmark
  const content = (
    <img
      src={src}
      alt={`${company.name} logo`}
      className={cn(
        'w-auto select-none',
        variant === 'emblem' ? 'h-9' : 'h-9 sm:h-11',
        className,
      )}
      draggable={false}
      decoding="async"
      {...(introTarget ? { 'data-nav-logo': '' } : {})}
    />
  )

  if (!asLink) return content

  return (
    <Link to="/" aria-label={`${company.name} — home`} className="inline-flex shrink-0">
      {content}
    </Link>
  )
}
