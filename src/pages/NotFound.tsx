import { ArrowRight, Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { Button } from '@/components/ui/Button'
import { mainNav } from '@/data/navigation'

export function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found.',
  })

  return (
    <section className="relative isolate overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container-page grid min-h-[calc(100svh-72px)] content-center gap-12 py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[4vw]">
        <div>
          <p className="font-mono text-base text-accent-soft">404</p>
          <h1 className="mt-4 text-[clamp(2.75rem,5.6vw,6rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-50">
            Nothing at this address.
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-slate-400">
            The page doesn't exist or has moved. Here's the way back.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button to="/" size="lg">
              <Home className="h-4 w-4" aria-hidden="true" /> Back to home
            </Button>
            <Button to="/services" variant="secondary" size="lg">
              Our services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <nav aria-label="Site pages">
          <ul>
            {mainNav.map((item) => (
              <li key={item.to} className="border-t border-line last:border-b">
                <Link
                  to={item.to}
                  className="group flex items-center justify-between py-4 text-lg text-slate-300 hover:text-accent-soft"
                >
                  {item.label}
                  <ArrowRight
                    className="h-4 w-4 text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-accent-soft"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
