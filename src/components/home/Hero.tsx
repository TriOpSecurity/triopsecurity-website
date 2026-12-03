import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { company } from '@/data/company'
import { Button } from '@/components/ui/Button'
import { NetworkVisual } from '@/components/ui/NetworkVisual'
import { Reveal } from '@/components/ui/Reveal'
import DecryptedText from '@/components/ui/reactbits/DecryptedText'
import StarBorder from '@/components/ui/reactbits/StarBorder'

// Brand accent — electric green from tailwind.config.js (accent.DEFAULT).
const ACCENT = '#63d019'

// Topography is heavy (canvas animation) and desktop-only, so load it lazily.
const Topography = lazy(() => import('@/components/ui/reactbits/Topography'))

export function Hero() {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Only animate when the visitor hasn't asked for reduced motion.
      // In the reduced-motion case we add nothing, so every element stays at
      // its natural, fully-visible state.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-reveal', {
          autoAlpha: 0,
          y: 20,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.12,
          delay: 0.1,
        })
      })

      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section className="relative overflow-hidden">
      {/* Desktop: animated topographic background at ~25% opacity. */}
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        aria-hidden="true"
      >
        <Suspense fallback={null}>
          <Topography
            color={ACCENT}
            opacity={0.25}
            mouseInteraction={false}
            className="h-full w-full"
            style={{ width: '100%', height: '100%' }}
          />
        </Suspense>
      </div>

      {/* Mobile fallback: the original faint grid. */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-faint opacity-30 [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)] md:hidden"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        <div ref={scope}>
          <p className="eyebrow mb-5 hero-reveal">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-accent" />
            Offensive Security · VAPT
          </p>
          <h1 className="text-balance text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            <DecryptedText
              text="Discover Risks."
              animateOn="view"
              sequential
              speed={55}
              maxIterations={16}
              revealDirection="start"
              scrambleColor={ACCENT}
            />
            <br />
            <DecryptedText
              text="Validate Exposure."
              animateOn="view"
              sequential
              speed={55}
              maxIterations={16}
              revealDirection="start"
              scrambleColor={ACCENT}
            />
            <br />
            <span className="bg-gradient-to-r from-accent-soft to-accent-deep bg-clip-text text-transparent">
              Strengthen Security.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400 hero-reveal">
            {company.description}
          </p>
          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center hero-reveal">
            <StarBorder
              as={Link}
              to="/products"
              color={ACCENT}
              className="text-base font-semibold text-white"
            >
              Explore Our Solutions
              <ArrowRight className="h-4 w-4" />
            </StarBorder>
            <Button to="/services" variant="secondary" size="lg">
              Our Services
            </Button>
          </div>
          <p className="mt-6 text-sm text-slate-500 hero-reveal">
            Offensive testing is performed only with authorization and an agreed scope.
          </p>
        </div>

        <Reveal immediate delay={0.15} className="order-first lg:order-last">
          <NetworkVisual />
        </Reveal>
      </div>
    </section>
  )
}
