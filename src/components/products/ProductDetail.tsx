import { ExternalLink, FileText, Mail } from 'lucide-react'
import type { Product } from '@/data/products'
import { mailto } from '@/data/company'
import { StatusBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

/** Full product entry on the Products & Solutions page: one full-width ruled row. */
export function ProductDetail({ product, index }: { product: Product; index: number }) {
  const requestMail = product.allowRequestInfo
    ? mailto('products', `Product information — ${product.name}`)
    : null

  return (
    <article
      id={product.id}
      className="grid scroll-mt-28 gap-8 py-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-20"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="flex items-center gap-4">
          <p className="font-mono text-sm text-slate-500">{String(index + 1).padStart(2, '0')}</p>
          <StatusBadge status={product.status} />
        </div>
        <h3 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-slate-50 lg:text-4xl">
          {product.name}
          {product.version && (
            <span className="ml-2 text-base font-normal text-slate-500">{product.version}</span>
          )}
        </h3>
        <p className="mt-3 text-base text-accent-soft">{product.tagline}</p>
        {product.isPlaceholderName && (
          <p className="mt-2 text-sm text-slate-500">Working name, official name to be confirmed.</p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          {product.externalUrl && (
            <Button href={product.externalUrl} size="sm">
              Open product <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
          {product.docsUrl && (
            <Button href={product.docsUrl} variant="secondary" size="sm">
              Documentation <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
          {requestMail && (
            <Button href={requestMail} variant="secondary" size="sm">
              <Mail className="h-4 w-4" aria-hidden="true" /> Tell me when it's ready
            </Button>
          )}
          {!product.externalUrl && !product.docsUrl && !requestMail && (
            <p className="text-sm text-slate-500">
              Access details will be published as this product matures.
            </p>
          )}
        </div>
      </div>

      <div>
        <p className="max-w-[68ch] text-lg leading-relaxed text-slate-300">{product.overview}</p>

        <div className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8">
          <div className="md:col-span-1">
            <h4 className="text-base font-semibold text-slate-100">What it does</h4>
            <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-slate-400">
              {product.capabilities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-base font-semibold text-slate-100">Built for</h4>
            <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-slate-400">
              {product.intendedUsers.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
          {product.limitations && product.limitations.length > 0 && (
            <div>
              <h4 className="text-base font-semibold text-slate-100">What it won't do yet</h4>
              <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-slate-400">
                {product.limitations.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
