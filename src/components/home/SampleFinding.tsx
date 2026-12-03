import { CheckCircle2 } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'

const STEPS = [
  'Sign in as customer A and open one of your own invoices.',
  'Change the invoice id in the request to one that belongs to customer B.',
  "The server returns customer B's invoice. It never checks who owns the record.",
]

/**
 * What a validated finding looks like in a TriOpSecurity report. The example
 * is synthetic and labelled as such; it shows the format, not a real client.
 */
export function SampleFinding() {
  return (
    <section
      className="border-y border-line bg-ink-900/50"
      aria-labelledby="sample-finding-title"
    >
      <div className="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[4vw] lg:py-28">
        <div className="max-w-xl">
          <h2
            id="sample-finding-title"
            className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-5xl"
          >
            Every finding, reproduced by hand
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400 lg:text-lg">
            No scanner dumps. Before anything goes in your report, one of us reproduces it,
            writes down the exact steps, and explains the fix in plain language, so your
            developers can verify it themselves.
          </p>
          <p className="mt-6 text-sm text-slate-500">
            The example on this page is made up to show the format. It is not from a client.
          </p>
        </div>

        <Reveal
          as="article"
          className="rounded-xl border border-slate-700/70 bg-ink-950 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.9)]"
        >
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 lg:px-8">
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-red-500/15 px-2.5 py-1 text-xs font-semibold text-red-300">
                High
              </span>
              <span className="font-mono text-xs tabular-nums text-slate-500">Finding F-03</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Validated manually
            </span>
          </header>

          <div className="space-y-6 px-6 py-6 lg:px-8 lg:py-8">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.02em] lg:text-2xl">
                Any customer can read another customer's invoices
              </h3>
              <p className="mt-2 font-mono text-sm text-slate-400">
                GET /api/invoices/<span className="text-slate-200">{'{id}'}</span>
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-300">How to reproduce</h4>
              <ol className="mt-3 space-y-2">
                {STEPS.map((step, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-slate-400">
                    <span className="mt-0.5 font-mono text-xs tabular-nums text-slate-500">
                      {i + 1}.
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg border border-line bg-ink-900/70 px-5 py-4">
              <h4 className="text-sm font-semibold text-slate-300">Fix</h4>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-400">
                Check that the signed-in customer owns the invoice before returning it, and
                add a test that requests another customer's id.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
