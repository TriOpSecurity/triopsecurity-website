import { company } from '@/data/company'
import { getIcon } from '@/lib/icons'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'

const approach = [
  { icon: 'target', title: 'Technical accuracy', text: 'Findings are verified and precise, not speculative.' },
  { icon: 'shield-check', title: 'Responsible research', text: 'We follow responsible security research practices.' },
  { icon: 'lock', title: 'Authorized testing', text: 'All offensive work happens within an agreed, authorized scope.' },
  { icon: 'trending-up', title: 'Continuous improvement', text: 'Our tools and methods evolve as threats change.' },
  { icon: 'wrench', title: 'Practical remediation', text: 'Guidance is actionable and tailored to your environment.' },
  { icon: 'file-text', title: 'Transparent communication', text: 'We communicate scope, status, and limitations honestly.' },
]

/**
 * Optional team members. Populate ONLY with verified information.
 * Leaving this empty hides the team section — no invented names or titles.
 */
const team: { name: string; role: string }[] = []

export function AboutUs() {
  useDocumentMeta({
    title: 'About Us',
    description:
      'TriOpSecurity is a cybersecurity startup developing offensive security tools and delivering responsible, authorized security testing and advisory services.',
  })

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A cybersecurity startup focused on real exposure"
        description="TriOpSecurity develops offensive security tools and offers cybersecurity solutions that help organizations understand and reduce their security risk."
      />

      {/* Overview */}
      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-bold">Company overview</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              {company.name} is a cybersecurity startup building security tools and offering
              cybersecurity solutions and services. Our work centres on offensive security —
              understanding how systems can be attacked so organizations can defend them
              better.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              We are an early-stage company. We build our own VAPT and red-teaming tools,
              and we test websites and applications by hand. Our three tools and our
              internship program are all still in development, and we say so plainly.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal delay={0.1} className="surface p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-accent-soft">
                Our mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                To help organizations understand their security risks through practical
                cybersecurity tools, responsible security testing, and actionable technical
                insights.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="surface p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-accent-soft">
                Our vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                To contribute to a more secure digital environment by making effective
                security assessment and risk identification more accessible.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="border-y border-line bg-ink-900/40">
        <div className="container-page py-16">
          <SectionHeading
            eyebrow="Our Approach"
            title="How we work"
            description="The commitments that shape every tool we build and every engagement we run."
          />
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {approach.map((a, i) => {
              const Icon = getIcon(a.icon)
              return (
                <Reveal key={a.title} delay={i * 0.05} className="flex gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-soft">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{a.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{a.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="container-page py-16">
        <SectionHeading
          eyebrow="Our Journey"
          title="Where we are"
          description="As an early-stage company, our story is just beginning. We'll document founding milestones, product releases, and research initiatives here as they happen — no invented dates or history."
        />
        <Reveal className="mt-8 surface p-6">
          <div className="flex items-start gap-4">
            <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
            <div>
              <h3 className="text-base font-semibold">Building our tools and training</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                Bounty Hunter, our VAPT platform, and our attack surface tool are in active
                development, alongside a 3-month VAPT internship for students and working
                professionals. We deliver manual security testing services today.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Team (optional) */}
      {team.length > 0 && (
        <section className="border-t border-line bg-ink-900/40">
          <div className="container-page py-16">
            <SectionHeading eyebrow="Team" title="The people behind TriOpSecurity" />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <div key={m.name} className="surface p-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-lg font-semibold text-accent-soft">
                    {m.name.charAt(0)}
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{m.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{m.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-page py-16">
        <Reveal className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-ink-800/50 px-6 py-10 text-center">
          <h2 className="text-2xl font-bold">Work with us</h2>
          <p className="max-w-xl text-sm text-slate-400">
            Explore our products and services, or reach out to discuss how we can help.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/products">Explore products</Button>
            <Button to="/contact" variant="secondary">
              Contact us
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
