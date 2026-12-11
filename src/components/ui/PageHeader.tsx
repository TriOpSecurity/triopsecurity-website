import { useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/cn'
import { onIntroDone } from '@/lib/intro'

interface PageHeaderProps {
  /** Deprecated: no longer rendered. The heading carries its own weight. */
  eyebrow?: string
  title: string
  description?: ReactNode
  children?: ReactNode
  /** Quieter header for legal and utility pages: no glow, smaller title. */
  plain?: boolean
}

/**
 * Inner-page header in the home hero's language: the site-wide dot grid,
 * a green glow on the right, and a large left-aligned title that rises into
 * place once the logo intro (if any) hands off.
 */
export function PageHeader({ title, description, children, plain = false }: PageHeaderProps) {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
        tl.from('.ph-line', { yPercent: 105, duration: 1, stagger: 0.08 })
        // Headers without a description or extra content have nothing to fade in.
        if (scope.current?.querySelector('.ph-fade')) {
          tl.from('.ph-fade', { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.08 }, '-=0.7')
        }
        const stop = onIntroDone(() => tl.play())
        return () => {
          stop()
          tl.kill()
        }
      })
      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section ref={scope} className="relative isolate overflow-hidden border-b border-line">
      <div
        className={cn(
          'pointer-events-none absolute inset-0 -z-10',
          plain ? 'page-grid-plain' : 'hero-grid',
        )}
        aria-hidden="true"
      />

      <div
        className={cn(
          'container-page',
          plain ? 'py-14 lg:py-20' : 'flex min-h-[40vh] flex-col justify-end py-16 lg:py-20',
        )}
      >
        <h1
          className={cn(
            'max-w-[18ch] font-extrabold tracking-[-0.04em] text-slate-50',
            plain
              ? 'text-4xl leading-[1.08] sm:text-5xl'
              : 'text-[clamp(2.5rem,5vw,5.25rem)] leading-[1.03]',
          )}
        >
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="ph-line block">{title}</span>
          </span>
        </h1>
        {description && (
          <p className="ph-fade mt-6 max-w-[62ch] text-lg leading-relaxed text-slate-400 lg:text-xl">
            {description}
          </p>
        )}
        {children && <div className="ph-fade mt-8">{children}</div>}
      </div>
    </section>
  )
}
