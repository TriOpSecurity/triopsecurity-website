import { Check, Mail, RotateCw } from 'lucide-react'
import type { Product } from '@/data/products'
import { mailto } from '@/data/company'
import { getIcon } from '@/lib/icons'
import { StatusBadge } from '@/components/ui/Badge'
import { FlipCard } from '@/components/ui/FlipCard'

/**
 * A product as a flip card. Front: what the tool is. Back: the problem it
 * solves, what it does and who it's for.
 */
export function ProductFlipCard({ product: p }: { product: Product }) {
  const Icon = getIcon(p.icon)
  const requestMail = p.allowRequestInfo ? mailto('products', `Product information — ${p.name}`) : null

  const front = (
    <div className="flex h-full flex-col p-7">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-ink-700/70 text-accent-soft">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <StatusBadge status={p.status} />
      </div>

      <h2 className="mt-8 text-3xl font-bold tracking-[-0.03em] text-slate-50">{p.name}</h2>
      {p.isPlaceholderName && (
        <p className="mt-1 text-xs italic text-slate-500">Working name, to be confirmed.</p>
      )}
      <p className="mt-4 text-lg font-medium leading-snug text-accent-soft">{p.tagline}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-slate-400">{p.shortDescription}</p>

      <p className="mt-auto flex items-center gap-2 border-t border-line pt-4 text-sm text-slate-500">
        <RotateCw className="h-4 w-4" aria-hidden="true" />
        Click or drag to see what it solves
      </p>
    </div>
  )

  const back = (
    <div className="flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-100">{p.name}</p>
        <Icon className="h-4 w-4 text-accent-soft" aria-hidden="true" />
      </div>

      <h3 className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
        The problem
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-200">{p.problem}</p>

      <h3 className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
        What it does
      </h3>
      <ul className="mt-2 space-y-1.5 text-sm leading-snug text-slate-400">
        {p.capabilities.map((c) => (
          <li key={c} className="flex gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            {c}
          </li>
        ))}
      </ul>

      <h3 className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
        Built for
      </h3>
      <p className="mt-2 text-sm leading-snug text-slate-400">{p.intendedUsers.join(' · ')}</p>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
        {requestMail ? (
          <a
            href={requestMail}
            className="inline-flex items-center gap-1.5 font-medium text-accent-soft hover:text-accent"
          >
            <Mail className="h-4 w-4" aria-hidden="true" /> Request info
          </a>
        ) : (
          <span />
        )}
        <span className="flex items-center gap-1.5 text-slate-500">
          <RotateCw className="h-3.5 w-3.5" aria-hidden="true" /> Flip back
        </span>
      </div>
    </div>
  )

  return (
    <FlipCard
      label={p.name}
      front={front}
      back={back}
      className="h-[700px] w-full max-w-[400px] xl:h-[630px]"
    />
  )
}
