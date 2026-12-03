import { lazy, Suspense, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { cn } from '@/lib/cn'
import DecryptedText from './reactbits/DecryptedText'

// Brand accent — electric green from tailwind.config.js (accent.DEFAULT).
const ACCENT = '#63d019'

// Desktop-only decorative canvas; loaded lazily so it never blocks first paint.
const Topography = lazy(() => import('./reactbits/Topography'))

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: ReactNode
  children?: ReactNode
  /**
   * Sober header with no topographic background and no decrypt effect — used
   * for legal and utility pages where a restrained look is more appropriate.
   */
  plain?: boolean
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  plain = false,
}: PageHeaderProps) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Animate only when motion is welcome; under reduced-motion we add
      // nothing, leaving every element at its natural, visible state.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.ph-reveal', {
          autoAlpha: 0,
          y: 18,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          delay: 0.05,
        })
      })
      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* Desktop: subtle animated topography (skipped on plain headers). */}
      {!plain && (
        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <Topography
              color={ACCENT}
              opacity={0.18}
              mouseInteraction={false}
              className="h-full w-full"
              style={{ width: '100%', height: '100%' }}
            />
          </Suspense>
        </div>
      )}

      {/* Faint grid — the mobile fallback (and the full background on plain headers). */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0 bg-grid-faint opacity-[0.4] [background-size:40px_40px]',
          !plain && 'md:hidden',
        )}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative py-16 sm:py-20">
        <div ref={scope} className="max-w-3xl">
          {eyebrow && <p className="eyebrow mb-4 ph-reveal">{eyebrow}</p>}
          <h1 className={cn('text-3xl font-bold sm:text-4xl lg:text-5xl', plain && 'ph-reveal')}>
            {plain ? (
              title
            ) : (
              <DecryptedText
                text={title}
                animateOn="view"
                sequential
                speed={55}
                maxIterations={14}
                revealDirection="start"
                scrambleColor={ACCENT}
              />
            )}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400 ph-reveal">
              {description}
            </p>
          )}
          {children && <div className="mt-8 ph-reveal">{children}</div>}
        </div>
      </div>
    </section>
  )
}
