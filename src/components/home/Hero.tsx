import { ArrowRight } from 'lucide-react'
import { company } from '@/data/company'
import { Button } from '@/components/ui/Button'
import { NetworkVisual } from '@/components/ui/NetworkVisual'
import { Reveal } from '@/components/ui/Reveal'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-faint opacity-30 [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="container-page relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        <Reveal immediate>
          <p className="eyebrow mb-5">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-accent" />
            Offensive Security · VAPT
          </p>
          <h1 className="text-balance text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            Discover Risks.
            <br />
            Validate Exposure.
            <br />
            <span className="bg-gradient-to-r from-accent-soft to-accent-deep bg-clip-text text-transparent">
              Strengthen Security.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            {company.description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/products" size="lg">
              Explore Our Solutions
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/services" variant="secondary" size="lg">
              Our Services
            </Button>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            Offensive testing is performed only with authorization and an agreed scope.
          </p>
        </Reveal>

        <Reveal immediate delay={0.15} className="order-first lg:order-last">
          <NetworkVisual />
        </Reveal>
      </div>
    </section>
  )
}
