import type { ReactNode } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import { company, mailto } from '@/data/company'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

interface CallToActionProps {
  title?: string
  body?: ReactNode
  /** Email subject for the primary action. */
  subject?: string
  /** Secondary action; defaults to "See our tools". Pass null to hide. */
  secondary?: { to: string; label: string } | null
  /** Text of the email button. */
  actionLabel?: string
}

/** Full-bleed closing band used at the end of every main page: the one next step, email. */
export function CallToAction({
  title = 'Ready to test your app?',
  body = "Tell us what you want tested. We'll reply with a proposed scope and plan. Pricing is based on scope, and testing starts only after written authorization.",
  subject = 'Security testing enquiry',
  secondary = { to: '/products', label: 'See our tools' },
  actionLabel = 'Email us to scope a test',
}: CallToActionProps) {
  const scopeHref = mailto('general', subject)

  return (
    <section
      className="relative isolate overflow-hidden border-t border-line"
      aria-labelledby="cta-title"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(38%_40%_at_78%_50%,rgba(99,208,25,0.10),transparent_100%)]"
        aria-hidden="true"
      />
      <Reveal className="container-page grid gap-10 py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[4vw] lg:py-28">
        <div>
          <h2
            id="cta-title"
            className="text-4xl font-bold tracking-[-0.035em] sm:text-5xl lg:text-6xl"
          >
            {title}
          </h2>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-slate-400">{body}</p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {scopeHref ? (
              <Button href={scopeHref} size="lg" className="px-7 py-4 text-lg">
                <Mail className="h-5 w-5" aria-hidden="true" /> {actionLabel}
              </Button>
            ) : (
              <Button to="/contact" size="lg" className="px-7 py-4 text-lg">
                Contact us
              </Button>
            )}
            {secondary && (
              <Button
                to={secondary.to}
                variant="secondary"
                size="lg"
                className="px-7 py-4 text-lg"
              >
                {secondary.label} <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
            )}
          </div>
          {company.email && (
            <p className="text-sm text-slate-500">
              Or write to{' '}
              <a
                href={`mailto:${company.email}`}
                className="text-slate-300 underline hover:text-accent-soft"
              >
                {company.email}
              </a>
            </p>
          )}
        </div>
      </Reveal>
    </section>
  )
}
