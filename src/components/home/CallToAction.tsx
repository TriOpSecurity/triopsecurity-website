import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

export function CallToAction() {
  return (
    <section className="container-page py-20">
      <Reveal className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-navy-800/70 to-ink-800/70 px-6 py-14 text-center shadow-card sm:px-12">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-faint opacity-20 [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Let's build a more secure digital environment.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-400">
            Connect with TriOpSecurity to discuss your cybersecurity requirements, explore
            our solutions, or learn more about our services.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/products" size="lg">
              Explore Products <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/contact" variant="secondary" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
