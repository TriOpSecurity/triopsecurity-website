import { lazy, Suspense, useRef } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { mailto } from '@/data/company'
import { Button } from '@/components/ui/Button'
import { onIntroDone } from '@/lib/intro'
import emblem from '@/assets/logo-emblem.png'

// WebGL effect (pulls in ogl) loads as its own chunk after the hero renders.
const ElectricLogo = lazy(() => import('@/components/ui/reactbits/ElectricLogo'))

const scopeHref = mailto('general', 'Security testing enquiry')

/**
 * Full-bleed home hero: headline and actions on the left, the ringed emblem
 * on the right, over the site-wide dot grid. The entrance waits for the logo
 * intro to finish so the two never play over each other.
 */
export function Hero() {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
        tl.from('.hero-line', { yPercent: 105, duration: 1.1, stagger: 0.09 })
          .from('.hero-fade', { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.08 }, '-=0.75')
          .from(
            '.hero-orb',
            { autoAlpha: 0, scale: 0.92, filter: 'blur(12px)', duration: 1.4 },
            0.1,
          )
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
    <section
      ref={scope}
      className="relative isolate overflow-hidden border-b border-line"
      aria-labelledby="hero-title"
    >
      {/* Green glow behind the emblem. */}
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container-page grid min-h-[calc(100svh-72px)] content-center items-center gap-8 py-12 sm:gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-[4vw] lg:py-20">
        <div>
          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,5.2vw,6rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-50"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block">We Don't Break In.</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line block text-accent">We Break Through.</span>
            </span>
          </h1>

          <p className="hero-fade mt-7 max-w-[54ch] text-lg leading-relaxed text-slate-400 lg:text-xl">
            Manual, validated security testing for web apps, APIs and networks, backed by
            tools we build in-house. Always authorized and scope‑bound.
          </p>

          <div className="hero-fade mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            {scopeHref ? (
              <Button href={scopeHref} size="lg" className="px-7 py-4 text-lg">
                <Mail className="h-5 w-5" aria-hidden="true" />
                Email us to scope a test
              </Button>
            ) : (
              <Button to="/contact" size="lg" className="px-7 py-4 text-lg">
                Contact us to scope a test
              </Button>
            )}
            <Button to="/services" variant="secondary" size="lg" className="px-7 py-4 text-lg">
              Our services <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>

          <p className="hero-fade mt-6 text-sm text-slate-500">
            Pricing is based on scope. Testing starts only after written authorization.
          </p>
        </div>

        <div className="hero-orb relative order-first mx-auto grid aspect-square w-44 place-items-center sm:w-56 lg:order-none lg:w-[min(36vw,560px)]">
          <div className="hero-orb__rings absolute inset-0 rounded-full" aria-hidden="true" />
          {/* Electric outline traced from the emblem's own shape, drawn behind it so the glow
              frames the emblem without washing it out. */}
          <Suspense fallback={null}>
            <ElectricLogo
              src={emblem}
              className="!absolute inset-0"
              color="#eaffd6"
              glowColor="#63d019"
              scale={0.616}
              intensity={1.1}
              glow={1.1}
              thickness={1.4}
              strands={3}
              bend={0.6}
              crackle={1.2}
              arcs={0.8}
              flicker={0.5}
              speed={1.8}
              cursorIntensity={0.75}
              cursorRadius={110}
            />
          </Suspense>
          <img
            src={emblem}
            alt=""
            className="hero-orb__emblem pointer-events-none relative w-[68%] select-none"
            draggable={false}
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
