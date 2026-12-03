import { ArrowRight, ExternalLink, FileText, Mail } from 'lucide-react'
import type { Product } from '@/data/products'
import { mailto } from '@/data/company'
import { getIcon } from '@/lib/icons'
import { StatusBadge } from '@/components/ui/Badge'
import { cn } from '@/lib/cn'

/** Compact product card for listings (home pipeline + catalogue grid). */
export function ProductCard({ product }: { product: Product }) {
  const Icon = getIcon(product.icon)
  const requestMail = product.allowRequestInfo
    ? mailto('products', `Product information — ${product.name}`)
    : null

  return (
    <article
      className={cn(
        'flex h-full flex-col rounded-xl border border-line bg-ink-800/50 p-6 shadow-card transition-colors duration-300 hover:border-accent/40 lg:p-7',
        // Dashed outline = not released yet; solid is reserved for available tools.
        product.status === 'in-development' && 'border-dashed border-slate-600/70',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-ink-700/70 text-accent-soft">
          <Icon className="h-5 w-5" />
        </span>
        <StatusBadge status={product.status} />
      </div>

      <h3 className="mt-4 flex items-center gap-2 text-lg font-semibold">
        {product.name}
        {product.version && (
          <span className="text-xs font-normal text-slate-500">{product.version}</span>
        )}
      </h3>
      {product.isPlaceholderName && (
        <p className="mt-1 text-xs italic text-slate-500">
          Working name — official name to be confirmed.
        </p>
      )}
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
        {product.shortDescription}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        {product.externalUrl && (
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-accent-soft hover:text-accent"
          >
            Open product <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
        {product.docsUrl && (
          <a
            href={product.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-slate-300 hover:text-white"
          >
            Docs <FileText className="h-3.5 w-3.5" />
          </a>
        )}
        {requestMail && (
          <a
            href={requestMail}
            className="inline-flex items-center gap-1.5 font-medium text-slate-300 hover:text-white"
          >
            Request info <Mail className="h-3.5 w-3.5" />
          </a>
        )}
        {!product.externalUrl && !product.docsUrl && !requestMail && (
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            Details coming soon <ArrowRight className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </article>
  )
}
