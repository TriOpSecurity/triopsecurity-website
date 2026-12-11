/**
 * Swipe Tabs, adapted from KokonutUI (@dorianbaffier, MIT, https://kokonutui.com).
 * Changes for this site: brand colours, no demo content, React 18 / Tailwind 3,
 * the panel area follows the selected panel's height (panels are long and uneven),
 * swipe is touch/pen only so mouse users can still select text, and the tab list
 * scrolls sideways on narrow screens.
 */

import {
  type AnimationPlaybackControls,
  animate,
  useMotionValue,
} from 'motion/react'
import {
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { cn } from '@/lib/cn'

export interface SwipeTabItem {
  id: string
  title: ReactNode
  /** Small trailing text in the tab, e.g. a count. */
  meta?: ReactNode
  content: ReactNode
}

interface SwipeTabsProps {
  items: SwipeTabItem[]
  /** Selected tab id (controlled). */
  value: string
  onChange: (id: string) => void
  /** Accessible name for the tab list. */
  label: string
  /** Classes for the bar that holds the tab list (e.g. sticky positioning). */
  barClassName?: string
  className?: string
}

// Past the first or last tab the panel moves this fraction of the drag.
const RUBBER_BAND = 0.35
// A release this fast (px per ms) changes tab however short the drag was.
const SWIPE_VELOCITY = 0.11
// Movement before deciding between a horizontal swipe and a vertical scroll.
const AXIS_LOCK = 6
// Release velocity is measured over the last stretch of the drag only.
const VELOCITY_WINDOW = 100
// A panel one full width away sits at this opacity while it slides in.
const NEIGHBOUR_OPACITY = 0.35
const SPRING = { type: 'spring', stiffness: 420, damping: 38 } as const
const EASE_OUT = [0.23, 1, 0.32, 1] as const

interface TabRect {
  left: number
  width: number
  top: number
  height: number
}

interface Drag {
  pointerId: number
  startX: number
  startY: number
  startProgress: number
  axis: 'x' | 'y' | null
  width: number
  samples: { x: number; t: number }[]
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)

/** The indicator rectangle at a fractional tab position. */
function indicatorRect(rects: TabRect[], progress: number): TabRect | null {
  const last = rects.length - 1
  if (last < 0) return null
  const p = clamp(progress, 0, last)
  const i = Math.min(Math.floor(p), Math.max(last - 1, 0))
  const a = rects[i]
  const b = rects[Math.min(i + 1, last)]
  const t = p - i
  let left = lerp(a.left, b.left, t)
  let width = lerp(a.width, b.width, t)
  // Rubber-banding past an end: the pill presses against the wall.
  const over = progress < 0 ? -progress : progress - last
  if (over > 0) {
    const squash = width * Math.min(over, 0.5) * 0.4
    width -= squash
    if (progress > last) left += squash
  }
  return { left, width, top: a.top, height: a.height }
}

function rubberBand(raw: number, last: number): number {
  if (raw < 0) return raw * RUBBER_BAND
  if (raw > last) return last + (raw - last) * RUBBER_BAND
  return raw
}

export function SwipeTabs({ items, value, onChange, label, barClassName, className }: SwipeTabsProps) {
  const count = items.length
  const selected = Math.max(
    items.findIndex((item) => item.id === value),
    0,
  )
  // Captured once, so React never rewrites the imperatively painted styles.
  const [initial] = useState(selected)

  // Fractional tab position; drives the track, indicator and label clip directly.
  const progress = useMotionValue(selected)

  const baseId = useId()
  const tablistRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])
  const rects = useRef<TabRect[]>([])
  const size = useRef({ width: 0, height: 0 })
  const anim = useRef<AnimationPlaybackControls | null>(null)
  const target = useRef(selected)
  const drag = useRef<Drag | null>(null)
  const suppressClick = useRef(false)
  const reducedMotion = useRef(false)
  const latest = useRef({ count, items, selected, onChange })
  latest.current = { count, items, selected, onChange }

  const paint = useCallback(
    (p: number) => {
      const track = trackRef.current
      if (track) track.style.transform = `translate3d(${(-p * 100) / count}%, 0, 0)`
      panelRefs.current.forEach((panel, i) => {
        if (panel) {
          const d = Math.min(Math.abs(p - i), 1)
          panel.style.opacity = String(1 - d * (1 - NEIGHBOUR_OPACITY))
        }
      })
      const overlay = overlayRef.current
      const r = indicatorRect(rects.current, p)
      if (overlay && r) {
        const right = size.current.width - r.left - r.width
        const bottom = size.current.height - r.top - r.height
        overlay.style.clipPath = `inset(${r.top}px ${right}px ${bottom}px ${r.left}px round ${r.height / 2}px)`
      }
    },
    [count],
  )

  // Keep the selected tab in view when the tab list scrolls sideways. Scrolls the
  // tab row itself (not scrollIntoView), so it never fights the page's own scroll.
  const revealTab = useCallback((smooth: boolean) => {
    const tab = tabRefs.current[latest.current.selected]
    const scroller = tablistRef.current?.parentElement
    if (!tab || !scroller || scroller.scrollWidth <= scroller.clientWidth) return
    const t = tab.getBoundingClientRect()
    const box = scroller.getBoundingClientRect()
    const pad = 24
    let delta = 0
    if (t.left < box.left + pad) delta = t.left - box.left - pad
    else if (t.right > box.right - pad) delta = t.right - box.right + pad
    if (delta) scroller.scrollBy({ left: delta, behavior: smooth ? 'smooth' : 'auto' })
  }, [])

  // Measure the tabs before paint, and again on resize and font load.
  useLayoutEffect(() => {
    const tablist = tablistRef.current
    if (!tablist) return
    let alive = true
    const measure = () => {
      if (!alive) return
      const box = tablist.getBoundingClientRect()
      const ratio = box.width / (tablist.offsetWidth || 1)
      const scale = Math.abs(ratio - 1) < 0.01 ? 1 : ratio
      size.current = { width: box.width / scale, height: box.height / scale }
      rects.current = tabRefs.current.slice(0, count).map((tab) => {
        const r = tab?.getBoundingClientRect()
        return r
          ? {
              left: (r.left - box.left) / scale,
              width: r.width / scale,
              top: (r.top - box.top) / scale,
              height: r.height / scale,
            }
          : { left: 0, width: 0, top: 0, height: 0 }
      })
      paint(progress.get())
      revealTab(false)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(tablist)
    document.fonts.ready.then(measure).catch(() => undefined)
    return () => {
      alive = false
      observer.disconnect()
    }
  }, [count, paint, progress, revealTab])

  // The viewport takes the selected panel's height, so a short panel next to a
  // long one doesn't leave a gap under it.
  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const panel = panelRefs.current[selected]
    if (!viewport || !panel) return
    const fit = () => {
      viewport.style.height = `${panel.offsetHeight}px`
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(panel)
    return () => observer.disconnect()
  }, [selected])

  useEffect(() => {
    const unsubscribe = progress.on('change', paint)
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      reducedMotion.current = query.matches
    }
    sync()
    query.addEventListener('change', sync)
    return () => {
      unsubscribe()
      query.removeEventListener('change', sync)
      anim.current?.stop()
    }
  }, [paint, progress])

  /** Moves the position to a tab. `velocity` is in tabs per second. */
  const settle = useCallback(
    (index: number, opts: { instant?: boolean; velocity?: number } = {}) => {
      target.current = index
      anim.current?.stop()
      anim.current = null
      if (opts.instant) {
        progress.jump(index)
        return
      }
      anim.current = reducedMotion.current
        ? animate(progress, index, { duration: 0.15, ease: EASE_OUT })
        : animate(progress, index, { ...SPRING, velocity: opts.velocity ?? 0 })
    },
    [progress],
  )

  const select = useCallback(
    (index: number, opts?: { instant?: boolean; velocity?: number }) => {
      const { count: n, items: list, selected: current } = latest.current
      const next = clamp(index, 0, n - 1)
      settle(next, opts)
      if (next !== current) latest.current.onChange(list[next].id)
    },
    [settle],
  )

  // `value` changed from outside (e.g. a #hash link): follow it.
  useEffect(() => {
    if (selected !== target.current && !drag.current) settle(selected)
  }, [selected, settle])


  useEffect(() => {
    revealTab(true)
  }, [selected, revealTab])

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = {
      ArrowRight: (i + 1) % count,
      ArrowLeft: (i - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }
    const next = keys[e.key]
    if (next === undefined) return
    e.preventDefault()
    tabRefs.current[next]?.focus()
    select(next, { instant: e.repeat })
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // Touch and pen only: with a mouse, a drag over the text should select it.
    if (count < 2 || e.pointerType === 'mouse') return
    drag.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startProgress: progress.get(),
      axis: null,
      width: e.currentTarget.clientWidth || 1,
      samples: [{ x: e.clientX, t: e.timeStamp }],
    }
  }

  const lockAxis = (current: Drag, e: PointerEvent<HTMLDivElement>) => {
    const dx = e.clientX - current.startX
    const dy = e.clientY - current.startY
    if (Math.max(Math.abs(dx), Math.abs(dy)) < AXIS_LOCK) return
    // Vertical wins ties: the page scroll is what most people are after.
    current.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    if (current.axis === 'x') {
      anim.current?.stop()
      current.startProgress = progress.get()
      current.startX = e.clientX
      current.samples = [{ x: e.clientX, t: e.timeStamp }]
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.dataset.dragging = ''
    }
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current || current.pointerId !== e.pointerId) return
    if (current.axis === null) lockAxis(current, e)
    if (current.axis !== 'x') return
    current.samples.push({ x: e.clientX, t: e.timeStamp })
    while (current.samples.length > 2 && e.timeStamp - current.samples[0].t > VELOCITY_WINDOW) {
      current.samples.shift()
    }
    const raw = current.startProgress - (e.clientX - current.startX) / current.width
    progress.set(rubberBand(raw, count - 1))
  }

  const endDrag = (e: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const current = drag.current
    if (!current || current.pointerId !== e.pointerId) return
    drag.current = null
    delete e.currentTarget.dataset.dragging
    if (current.axis !== 'x') return
    if (!cancelled) {
      suppressClick.current = true
      window.setTimeout(() => {
        suppressClick.current = false
      }, 0)
    }
    const first = current.samples[0]
    const vx = (e.clientX - first.x) / Math.max(e.timeStamp - first.t, 1)
    const p = progress.get()
    let next = Math.round(p)
    if (!cancelled && Math.abs(vx) > SWIPE_VELOCITY) {
      next = vx < 0 ? Math.floor(p) + 1 : Math.ceil(p) - 1
    }
    select(next, { velocity: (-vx * 1000) / current.width })
  }

  const tabId = (i: number) => `${baseId}-tab-${i}`
  const panelId = (i: number) => `${baseId}-panel-${i}`

  const tabInner = (item: SwipeTabItem, metaClass: string) => (
    <>
      <span className="whitespace-nowrap">{item.title}</span>
      {item.meta !== undefined && (
        <span className={cn('font-mono text-xs', metaClass)}>{item.meta}</span>
      )}
    </>
  )

  return (
    <div className={className}>
      <div className={barClassName}>
        <div className="container-page overflow-x-auto py-3 [scrollbar-width:none]">
          <div
            ref={tablistRef}
            role="tablist"
            aria-label={label}
            className="relative inline-flex w-max rounded-full border border-line bg-ink-800/80 p-1"
          >
            {items.map((item, i) => {
              const isSelected = i === selected
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={tabId(i)}
                  aria-selected={isSelected}
                  aria-controls={panelId(i)}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className="relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-slate-400 outline-none transition-colors duration-150 ease-out hover:text-slate-100 focus-visible:ring-2 focus-visible:ring-accent sm:text-[15px]"
                >
                  {tabInner(item, 'text-slate-500')}
                </button>
              )
            })}
            {/* The same labels in the active colour, clipped to the indicator, so
                each label is exactly right at every point of the slide. */}
            <div
              ref={overlayRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex bg-accent p-1"
              style={{ clipPath: 'inset(0 100% 0 0)' }}
            >
              {items.map((item) => (
                <span
                  key={item.id}
                  className="flex shrink-0 items-center gap-2 px-4 py-2 text-sm font-medium text-ink-950 sm:text-[15px]"
                >
                  {tabInner(item, 'text-ink-950/60')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* overflow: clip (not hidden) so sticky content inside panels still sticks. */}
      <div
        ref={viewportRef}
        className="relative touch-pan-y overflow-clip transition-[height] duration-300 ease-out data-[dragging]:cursor-grabbing data-[dragging]:select-none motion-reduce:transition-none"
        onClickCapture={(e) => {
          if (suppressClick.current) {
            suppressClick.current = false
            e.preventDefault()
            e.stopPropagation()
          }
        }}
        onLostPointerCapture={(e) => endDrag(e, false)}
        onPointerCancel={(e) => endDrag(e, true)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e, false)}
      >
        <div
          ref={trackRef}
          className="flex items-start will-change-transform"
          style={{
            width: `${count * 100}%`,
            transform: `translate3d(${(-initial * 100) / count}%, 0, 0)`,
          }}
        >
          {items.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => {
                panelRefs.current[i] = el
              }}
              id={panelId(i)}
              role="tabpanel"
              aria-labelledby={tabId(i)}
              aria-hidden={i !== selected}
              // React 18 has no boolean `inert` prop; an empty string sets the attribute.
              {...({ inert: i !== selected ? '' : undefined } as object)}
              tabIndex={-1}
              className="outline-none"
              style={{
                width: `${100 / count}%`,
                opacity: i === initial ? 1 : NEIGHBOUR_OPACITY,
              }}
            >
              {item.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
