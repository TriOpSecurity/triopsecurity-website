import { Mail, Phone, MapPin, Boxes, Briefcase, Handshake, LifeBuoy } from 'lucide-react'
import { company, inboxFor, mailto } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'

const enquiryTypes = [
  {
    icon: Briefcase,
    title: 'Business inquiries',
    text: 'General questions about TriOpSecurity and how we can help.',
    role: 'general' as const,
    subject: 'Business enquiry',
  },
  {
    icon: Boxes,
    title: 'Product inquiries',
    text: 'Questions about our tools, access, and development status.',
    role: 'products' as const,
    subject: 'Product enquiry',
  },
  {
    icon: LifeBuoy,
    title: 'Service inquiries',
    text: 'Scope a VAPT, red-team, or consulting engagement.',
    role: 'services' as const,
    subject: 'Service enquiry',
  },
  {
    icon: Handshake,
    title: 'Partnerships & collaborations',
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

  const hasEmail = Boolean(company.email)

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Get in touch"
        description="Reach out to discuss your cybersecurity requirements, explore our solutions, or learn more about our services. We'll respond as quickly as we can."
      />

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Direct contact details */}
          <Reveal>
            <h2 className="text-xl font-bold">Contact details</h2>
            <p className="mt-2 text-sm text-slate-400">
              The most reliable way to reach us is by email.
            </p>

            <ul className="mt-6 space-y-4">
              {hasEmail && (
                <li className="flex items-start gap-3.5 surface p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-soft">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">Email</p>
                    <a
                      href={mailto('general') ?? undefined}
                      className="link-muted break-all text-sm"
                    >
                      {company.email}
                    </a>
                  </div>
                </li>
              )}

              {company.phone && (
                <li className="flex items-start gap-3.5 surface p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-soft">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">Phone</p>
                    <a
                      href={`tel:${company.phone.replace(/\s+/g, '')}`}
                      className="link-muted text-sm"
                    >
                      {company.phone}
                    </a>
                  </div>
                </li>
              )}

              {company.location && (
                <li className="flex items-start gap-3.5 surface p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-soft">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">Location</p>
                    <p className="text-sm text-slate-400">{company.location}</p>
                  </div>
                </li>
              )}
            </ul>

            {company.socials.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-slate-200">Follow us</p>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {company.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-lg border border-line bg-ink-800/60 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-accent/40 hover:text-white"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!hasEmail && (
              <p className="mt-6 rounded-xl border border-line bg-ink-800/40 px-4 py-3 text-sm text-slate-400">
                Contact details will appear here once confirmed.
              </p>
            )}
          </Reveal>

          {/* Enquiry routes */}
          <Reveal delay={0.1}>
            <h2 className="text-xl font-bold">What can we help with?</h2>
            <p className="mt-2 text-sm text-slate-400">
              Choose the option that fits best — it opens a pre-addressed email.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {enquiryTypes.map((e) => {
                const Icon = e.icon
                const addr = inboxFor(e.role)
                const href = mailto(e.role, e.subject)
                return (
                  <div
                    key={e.title}
                    className="flex flex-col rounded-xl border border-line bg-ink-800/50 p-5 shadow-card"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-soft">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 text-base font-semibold">{e.title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">
                      {e.text}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-soft hover:text-accent"
                      >
                        <Mail className="h-4 w-4" />
                        Email us
                        {addr !== company.email && addr ? (
                          <span className="sr-only"> at {addr}</span>
                        ) : null}
                      </a>
                    ) : (
                      <span className="mt-4 text-sm text-slate-500">
                        Contact details coming soon
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-slate-500">
              We don't use a web form — reaching us by email keeps your information in your
              own mail client until you choose to send it. No data is collected by this
              website.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
