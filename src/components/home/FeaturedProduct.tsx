import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react'
import { featuredProduct } from '@/data/products'
import { mailto } from '@/data/company'
import { getIcon } from '@/lib/icons'
import { StatusBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

export function FeaturedProduct() {
  const p = featuredProduct
  const Icon = getIcon(p.icon)
  const requestMail = p.allowRequestInfo
    ? mailto('products', `Product information — ${p.name}`)
    : null

  return (
    <section className="container-page py-20">
      <Reveal className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-ink-800/80 to-navy-800/50 p-8 shadow-card sm:p-10 lg:p-12">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow mb-4">Featured Product</p>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent-soft">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-2xl font-bold">{p.name}</h2>
                <div className="mt-1 flex items-center gap-2">
                  <StatusBadge status={p.status} />
                  {p.version && (
                    <span className="text-xs text-slate-500">{p.version}</span>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-5 text-base leading-relaxed text-slate-300">{p.overview}</p>

            {p.limitations && p.limitations.length > 0 && (
              <p className="mt-4 rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm text-amber-200/90">
                {p.limitations[0]}
              </p>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button to="/products#flagship-v1" size="md">
                Product details <ArrowRight className="h-4 w-4" />
              </Button>
              {p.externalUrl ? (
                <Button href={p.externalUrl} variant="secondary" size="md">
                  Open product <ExternalLink className="h-4 w-4" />
                </Button>
              ) : requestMail ? (
                <Button href={requestMail} variant="secondary" size="md">
                  Request information
                </Button>
              ) : null}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Key capabilities
            </h3>
            <ul className="mt-4 space-y-3">
              {p.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
