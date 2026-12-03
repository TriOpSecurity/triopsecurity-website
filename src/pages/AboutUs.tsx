import { Link } from 'react-router-dom'
import { company } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { ContactSection } from '@/components/about/ContactSection'

const approach = [
  { title: 'Technical accuracy', text: 'Findings are verified and precise, not speculative.' },
  { title: 'Responsible research', text: 'We follow responsible security research practices.' },
  { title: 'Authorized testing', text: 'All offensive work happens within an agreed, authorized scope.' },
  { title: 'Continuous improvement', text: 'Our tools and methods evolve as threats change.' },
  { title: 'Practical remediation', text: 'Guidance is actionable and tailored to your environment.' },
  { title: 'Transparent communication', text: 'We communicate scope, status, and limitations honestly.' },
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
      'About TriOpSecurity, a cybersecurity startup developing offensive security tools and delivering authorized security testing, and how to get in touch.',
  })

  return (
    <>
      <PageHeader
        title="A small team focused on real exposure"
        description="TriOpSecurity develops offensive-security tools and tests web apps, APIs and networks by hand, so organizations can see where they're actually exposed."
      >
        <Link
          to={{ pathname: '/about', hash: '#contact' }}
          className="text-base font-medium text-accent-soft underline decoration-accent-soft/40 underline-offset-4 hover:decoration-accent-soft"
        >
          Get in touch ↓
        </Link>
      </PageHeader>

      {/* Overview: one statement, then the plain detail */}
      <section className="container-page py-20 lg:py-28">
        <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[4vw]">
          <p className="text-2xl font-medium leading-[1.25] tracking-[-0.02em] text-slate-100 sm:text-3xl sm:leading-[1.25] lg:text-[2.6rem] lg:leading-[1.2]">
            We study how systems get attacked so the people who run them can defend them
            better.
          </p>
          <div className="max-w-[56ch] space-y-4 text-base leading-relaxed text-slate-400 lg:text-lg">
            <p>
              {company.name} is an early-stage cybersecurity company. We build our own VAPT
              and red-teaming tools, and we test websites and applications by hand.
            </p>
            <p>
              Our three tools and our internship program are all still in development, and
              we say so plainly.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Mission and vision */}
      <section className="border-y border-line bg-ink-900/40">
        <div className="container-page grid gap-12 py-20 md:grid-cols-2 md:gap-[4vw] lg:py-28">
          <Reveal>
            <h2 className="text-base font-semibold text-slate-400">Our mission</h2>
            <p className="mt-4 max-w-[34ch] text-2xl font-medium leading-snug tracking-[-0.015em] text-slate-100 lg:text-3xl">
              Help organizations understand their security risks through practical tools,
              responsible testing and clear technical advice.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-base font-semibold text-slate-400">Our vision</h2>
            <p className="mt-4 max-w-[34ch] text-2xl font-medium leading-snug tracking-[-0.015em] text-slate-100 lg:text-3xl">
              A safer digital environment, where good security assessment is within reach
              of more teams.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="container-page py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw]">
          <SectionHeading
            title="How we work"
            description="The commitments behind every tool we build and every engagement we run."
          />
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.04} className="border-t border-line py-7">
                <dt className="text-lg font-semibold text-slate-100">{a.title}</dt>
                <dd className="mt-2 text-base leading-relaxed text-slate-400">{a.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Where we are */}
      <section className="border-t border-line">
        <div className="container-page grid gap-10 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-28">
          <SectionHeading
            title="Where we are"
            description="Our story is just starting. We'll add milestones here as they happen, never invented dates or history."
          />
          <Reveal>
            <ol className="relative border-l border-line pl-8">
              <li className="relative">
                <span
                  className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <p className="font-mono text-sm text-accent-soft">Now</p>
                <h3 className="mt-2 text-xl font-semibold text-slate-50">
                  Building our tools and training
                </h3>
                <p className="mt-3 max-w-[64ch] text-base leading-relaxed text-slate-400">
                  Bounty Hunter, our VAPT platform and our attack surface tool are in active
                  development, alongside a 3-month VAPT internship for students and working
                  professionals. We deliver manual security testing today.
                </p>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Team (optional) */}
      {team.length > 0 && (
        <section className="border-t border-line">
          <div className="container-page py-20 lg:py-28">
            <SectionHeading title="The people behind TriOpSecurity" />
            <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <li key={m.name} className="border-t border-line py-6">
                  <p className="text-lg font-semibold text-slate-50">{m.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{m.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ContactSection />
    </>
  )
}
