import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

interface MasonryWallProps {
  children: ReactNode
  /** Height in px the wall is clipped to before "Show more". */
  collapsedHeight?: number
  /** Column count at large widths (1 on phones, 2 on tablets). */
  columns?: 2 | 3
  className?: string
}

/**
 * Masonry wall of cards (CSS columns, so cards keep their natural height).
 * When the wall is taller than `collapsedHeight` it is clipped with a fade
 * and a "Show more" toggle; when it fits, no toggle is shown at all.
 * The fade is a mask on the cards themselves, so the site background
 * shows through instead of a painted gradient band.
 */
export function MasonryWall({
  children,
  collapsedHeight = 640,
  columns = 3,
  className,
}: MasonryWallProps) {
  const innerRef = useRef<HTMLDivElement>(null)
  const [fullHeight, setFullHeight] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const id = useId()

  useEffect(() => {
    const el = innerRef.current
    if (!el) return
    const measure = () => setFullHeight(el.scrollHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const overflows = fullHeight > collapsedHeight + 80
  const clipped = overflows && !expanded

  return (
    <div className={className}>
      <div
        id={id}
        className="overflow-hidden transition-[max-height] duration-500 ease-out motion-reduce:transition-none"
        style={{
          maxHeight: overflows ? (expanded ? fullHeight : collapsedHeight) : undefined,
          maskImage: clipped ? 'linear-gradient(to bottom, #000 62%, transparent)' : undefined,
          WebkitMaskImage: clipped ? 'linear-gradient(to bottom, #000 62%, transparent)' : undefined,
        }}
      >
        <div
          ref={innerRef}
          className={cn(
            'gap-5 sm:columns-2 [&>*]:mb-5 [&>*]:break-inside-avoid',
            columns === 3 && 'lg:columns-3',
          )}
        >
          {children}
        </div>
      </div>

      {overflows && (
        <div className="mt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls={id}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-800/70 px-5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-sm transition-colors hover:border-accent/40 hover:text-accent-soft"
          >
            {expanded ? 'Show less' : 'Show more'}
            <ChevronDown
              className={cn('h-4 w-4 transition-transform duration-300', expanded && 'rotate-180')}
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </div>
  )
}

interface WallCardProps {
  /** Main statement of the card (the "quote" slot). */
  children: ReactNode
  /** Small chips under the statement. */
  tags?: string[]
  /** Icon tile in the attribution row. */
  icon: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  /** Right side of the attribution row: a badge or link. */
  aside?: ReactNode
  className?: string
}

/** Card for a MasonryWall: statement on top, ruled attribution row below. */
export function WallCard({ children, tags, icon, title, subtitle, aside, className }: WallCardProps) {
  return (
    <article
      className={cn(
        'rounded-xl border border-line bg-ink-800/60 p-6 shadow-card backdrop-blur-sm transition-colors duration-300 hover:border-accent/40',
        className,
      )}
    >
      <div className="text-[15px] leading-relaxed text-slate-300">{children}</div>

      {tags && tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-line bg-ink-900/60 px-2.5 py-1 text-xs text-slate-400"
            >
              {t}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-700/70 text-accent-soft">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-slate-50">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
        </div>
        {aside && <div className="shrink-0">{aside}</div>}
      </div>
    </article>
  )
}
