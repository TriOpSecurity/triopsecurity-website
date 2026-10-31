import { CheckCircle2, ExternalLink, FileText, Mail, Users } from 'lucide-react'
import type { Product } from '@/data/products'
import { mailto } from '@/data/company'
import { getIcon } from '@/lib/icons'
import { StatusBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

/** Full product entry used on the Products & Solutions page. */
export function ProductDetail({ product }: { product: Product }) {
  const Icon = getIcon(product.icon)
  const requestMail = product.allowRequestInfo
    ? mailto('products', `Product information — ${product.name}`)
    : null

  return (
    <article
      id={product.id}
      className="scroll-mt-24 rounded-2xl border border-line bg-ink-800/50 p-6 shadow-card sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-ink-700/70 text-accent-soft">
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <h3 className="text-xl font-bold">
              {product.name}
              {product.version && (
                <span className="ml-2 text-sm font-normal text-slate-500">
                  {product.version}
                </span>
              )}
            </h3>
            <p className="mt-1 text-sm text-accent-soft">{product.tagline}</p>
            {product.isPlaceholderName && (
              <p className="mt-1 text-xs italic text-slate-500">
                Working name — official name to be confirmed.
              </p>
            )}
          </div>
        </div>
        <StatusBadge status={product.status} className="shrink-0" />
      </div>

      <p className="mt-5 text-base leading-relaxed text-slate-300">{product.overview}</p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            Key capabilities
          </h4>
          <ul className="mt-3 space-y-2.5">
            {product.capabilities.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
              <Users className="h-4 w-4" /> Intended users
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              {product.intendedUsers.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>

          {product.limitations && product.limitations.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                Known limitations
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                {product.limitations.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-6">
        {product.externalUrl && (
          <Button href={product.externalUrl} size="sm">
            Open product <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        )}
        {product.docsUrl && (
          <Button href={product.docsUrl} variant="secondary" size="sm">
            Documentation <FileText className="h-3.5 w-3.5" />
          </Button>
        )}
        {requestMail && (
          <Button href={requestMail} variant="secondary" size="sm">
            Request information <Mail className="h-3.5 w-3.5" />
          </Button>
        )}
        {!product.externalUrl && !product.docsUrl && !requestMail && (
          <p className="text-sm text-slate-500">
            Access details will be published as this product matures.
          </p>
        )}
      </div>
    </article>
  )
}
