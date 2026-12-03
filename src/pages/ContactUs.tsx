import { ArrowUpRight, Mail } from 'lucide-react'
import { company, inboxFor, mailto } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'

const enquiryTypes = [
  {
    title: 'Business enquiries',
    text: 'General questions about TriOpSecurity and how we can help.',
    role: 'general' as const,
    subject: 'Business enquiry',
  },
  {
    title: 'Service enquiries',
    text: 'Scope a VAPT, red-team or consulting engagement.',
    role: 'services' as const,
    subject: 'Service enquiry',
  },
  {
    title: 'Product enquiries',
    text: 'Questions about our tools, access and development status.',
    role: 'products' as const,
    subject: 'Product enquiry',
  },
  {
    title: 'Partnerships and collaborations',
    text: 'Explore working together or research collaboration.',
    role: 'partnerships' as const,
    subject: 'Partnership enquiry',
  },
]

export function ContactUs() {
  useDocumentMeta({
    title: 'Contact Us',
    description:
      'Get in touch with TriOpSecurity for business, product, service, and partnership inquiries.',
  })

  const generalMail = mailto('general', 'Security testing enquiry')

  return (
    <>
      <PageHeader
        title="Write to us"
        description="Email is the most reliable way to reach us. Tell us what you'd like tested or what you want to know, and we'll reply as quickly as we can."
      >
        {company.email && generalMail ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button href={generalMail} size="lg" className="px-7 py-4 text-lg">
              <Mail className="h-5 w-5" aria-hidden="true" /> Email us
            </Button>
            <a
              href={`mailto:${company.email}`}
              className="break-all text-lg text-slate-200 underline decoration-slate-600 hover:text-accent-soft hover:decoration-accent-soft"
            >
              {company.email}
            </a>
          </div>
        ) : (
          <p className="text-base text-slate-400">Contact details will appear here once confirmed.</p>
        )}
      </PageHeader>

      <section className="container-page py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw]">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-50 lg:text-4xl">
              What's it about?
            </h2>
            <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-slate-400">
              Pick the closest topic. Each one opens a pre-addressed email in your own mail
              app.
            </p>
            {(company.phone || company.location) && (
              <dl className="mt-10 space-y-5 text-base">
                {company.phone && (
                  <div>
                    <dt className="text-sm text-slate-500">Phone</dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${company.phone.replace(/\s+/g, '')}`}
                        className="text-slate-200 hover:text-accent-soft"
                      >
                        {company.phone}
                      </a>
                    </dd>
                  </div>
                )}
                {company.location && (
                  <div>
                    <dt className="text-sm text-slate-500">Location</dt>
                    <dd className="mt-1 text-slate-200">{company.location}</dd>
                  </div>
                )}
              </dl>
            )}
          </Reveal>

          <Reveal delay={0.06}>
            <ul>
              {enquiryTypes.map((e) => {
                const addr = inboxFor(e.role)
                const href = mailto(e.role, e.subject)
                const row = (
                  <>
                    <span>
                      <span className="block text-xl font-semibold tracking-[-0.015em] text-slate-50 transition-colors group-hover:text-accent-soft">
                        {e.title}
                      </span>
                      <span className="mt-1.5 block text-base leading-relaxed text-slate-400">
                        {e.text}
                      </span>
                    </span>
                    {href ? (
                      <ArrowUpRight
                        className="h-6 w-6 shrink-0 text-slate-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                        aria-hidden="true"
                      />
                    ) : (
                      <span className="shrink-0 text-sm text-slate-500">Coming soon</span>
                    )}
                  </>
                )
                return (
                  <li key={e.title} className="border-t border-line last:border-b">
                    {href ? (
                      <a
                        href={href}
                        className="group flex items-start justify-between gap-6 py-7"
                      >
                        {row}
                        {addr && addr !== company.email ? (
                          <span className="sr-only"> (emails {addr})</span>
                        ) : null}
                      </a>
                    ) : (
                      <div className="flex items-start justify-between gap-6 py-7">{row}</div>
                    )}
                  </li>
                )
              })}
            </ul>

            {company.socials.length > 0 && (
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-base">
                {company.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 underline decoration-slate-600 hover:text-accent-soft"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-10 max-w-[64ch] text-sm leading-relaxed text-slate-500">
              We don't use a web form. Emailing us keeps your information in your own mail
              app until you choose to send it, and this website collects no data.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
