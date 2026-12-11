import { lazy, Suspense } from 'react'
import { Check, Mail } from 'lucide-react'
import type { Product } from '@/data/products'
import { mailto } from '@/data/company'
import { getIcon } from '@/lib/icons'
import { StatusBadge } from '@/components/ui/Badge'
import { FlipCard } from '@/components/ui/FlipCard'

// WebGL silk background, loaded as its own chunk after the cards render.
const Silk = lazy(() => import('@/components/ui/reactbits/Silk'))

/**
 * A product as a flip card. Front: what the tool is. Back: the problem it
 * solves, what it does and who it's for.
 */
/**
 * Silk in the product's logo colours, filling the whole face behind its content,
 * with a dark wash on top so the text stays readable.
 */
function SilkLayer({ product: p, wash }: { product: Product; wash: string }) {
  if (!p.silk) return null
  return (
    <div className="pointer-events-none !absolute inset-0 !z-0" aria-hidden="true">
      <Suspense fallback={null}>
        <Silk
          color={p.silk.color}
          sheenColor={p.silk.sheen}
          speed={3}
          scale={1.1}
          rotation={-0.5}
          sheen={0.55}
          depth={0.65}
          glow={0.3}
          noiseIntensity={1.2}
          clickRipple={false}
        />
      </Suspense>
      <div className={`absolute inset-0 ${wash}`} />
    </div>
  )
}

export function ProductFlipCard({ product: p }: { product: Product }) {
  const Icon = getIcon(p.icon)
  // Logo-matched accent (e.g. silver for Reaper); otherwise the brand green classes apply.
  const tint = p.accentText ? { color: p.accentText } : undefined
  // Back-face accent: the same logo colour as the front tagline.
  const backTint = p.highlight ? { color: p.highlight.tagline } : tint
  // Title gradient, reused for the name on the back.
  const titleGradient = p.highlight
    ? { backgroundImage: `linear-gradient(100deg, ${p.highlight.title[0]}, ${p.highlight.title[1]})` }
    : undefined
  const requestMail = p.allowRequestInfo ? mailto('products', `Product information — ${p.name}`) : null

  const front = (
    // Every child sits above the thread layer (z-10); the layer itself is forced to z-0.
    <div className="relative flex h-full flex-col p-6 [text-shadow:0_1px_3px_rgba(0,0,0,0.85)] sm:p-7 [&>*]:relative [&>*]:z-10">
      <SilkLayer product={p} wash="bg-gradient-to-b from-zinc-950/15 via-zinc-950/65 to-zinc-950/85" />
      {p.logo ? (
        // Logo on top, text below. Every logo gets the same box, so titles line up across cards.
        <div className="flex h-44 items-center justify-center sm:h-52">
          <img
            src={p.logo}
            alt={`${p.name} logo`}
            className={`pointer-events-none mx-auto w-auto select-none object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] ${p.logoLarge ? 'h-44 sm:h-52' : 'h-32 sm:h-40'}`}
            draggable={false}
            decoding="async"
          />
        </div>
      ) : (
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-800/80 text-accent-soft">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      )}

      <h2
        className={`${p.logo ? 'mt-4' : 'mt-6'} text-2xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-3xl ${
          // Gradient text: text-shadow would show through the clipped glyphs, so swap it for a drop-shadow filter.
          p.highlight ? 'bg-clip-text text-transparent drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] [text-shadow:none]' : ''
        }`}
        style={titleGradient}
      >
        {p.name}
      </h2>
      {p.isPlaceholderName && (
        <p className="mt-1 text-xs italic text-zinc-300">Working name, to be confirmed.</p>
      )}
      {/* Two-line slot so the descriptions start at the same height on every card. */}
      <p className="mt-3 min-h-[2.75em] text-base font-medium leading-snug text-accent-soft sm:text-lg" style={p.highlight ? { color: p.highlight.tagline } : tint}>{p.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-zinc-200 sm:text-[15px]">{p.shortDescription}</p>
    </div>
  )

  const back = (
    // Same layering as the front: content above a darker silk layer.
    <div className="relative flex h-full flex-col p-5 [text-shadow:0_1px_3px_rgba(0,0,0,0.85)] sm:p-6 [&>*]:relative [&>*]:z-10">
      <SilkLayer product={p} wash="bg-gradient-to-b from-zinc-950/70 via-zinc-950/75 to-zinc-950/80" />
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-base font-bold tracking-[-0.01em] text-zinc-50">
          <Icon className="h-4 w-4 text-accent-soft" style={backTint} aria-hidden="true" />
          <span
            className={p.highlight ? 'bg-clip-text text-transparent drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] [text-shadow:none]' : undefined}
            style={titleGradient}
          >
            {p.name}
          </span>
        </p>
        <StatusBadge status={p.status} />
      </div>

      <h3 className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft" style={backTint}>
        The problem
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">{p.problem}</p>

      <h3 className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft" style={backTint}>
        What it does
      </h3>
      <ul className="mt-1.5 space-y-1 text-[13px] leading-snug text-zinc-200 sm:text-sm">
        {p.capabilities.map((c) => (
          <li key={c} className="flex gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" style={backTint} aria-hidden="true" />
            {c}
          </li>
        ))}
      </ul>

      <h3 className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft" style={backTint}>
        Built for
      </h3>
      <p className="mt-1.5 text-[13px] leading-snug text-zinc-200 sm:text-sm">{p.intendedUsers.join(' · ')}</p>

      {requestMail && (
        <div className="mt-auto border-t border-white/15 pt-3 text-sm">
          <a
            href={requestMail}
            className="inline-flex items-center gap-1.5 font-medium text-accent-soft hover:text-accent"
            style={backTint}
          >
            <Mail className="h-4 w-4" aria-hidden="true" /> Request info
          </a>
        </div>
      )}
    </div>
  )

  return (
    <FlipCard
      label={p.name}
      front={front}
      back={back}
      // 7:10, the Flick Card's own ratio.
      className="h-[640px] w-full max-w-[440px] sm:aspect-[7/10] sm:h-auto"
    />
  )
}
