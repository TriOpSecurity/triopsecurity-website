import { ArrowUpRight, Mail } from 'lucide-react'
import { internship } from '@/data/products'
import { company, mailto } from '@/data/company'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StatusBadge } from '@/components/ui/Badge'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { CallToAction } from '@/components/home/CallToAction'

const facts = [
  { value: '3', unit: 'months', note: '12 weeks, start to finish' },
  { value: '2', unit: 'training days a week', note: 'Practice and project work the rest of the week' },
  { value: '3', unit: 'tracks', note: 'Network, web and API' },
  { value: '1', unit: 'capstone', note: 'An engagement you plan, test and report' },
]

const reasons = [
  {
    title: 'You test from the first week',
    text: 'Two training days teach the technique. The rest of the week you put it into practice on real training targets and project work.',
  },
  {
    title: 'Network, web and API in one program',
    text: 'Most courses stop at one layer. You work across all three, the way a real VAPT engagement does.',
  },
  {
    title: 'Learn from people who build the tools',
    text: 'TriOpSecurity builds its own offensive-security tools and tests systems by hand. You learn the workflow we actually use.',
  },
  {
    title: 'Leave with a report you can show',
    text: 'You finish with a full VAPT report and a capstone presentation, the kind of work an employer or client asks to see.',
  },
  {
    title: 'Ethics built in, not bolted on',
    text: 'Scope, written authorization and responsible disclosure come first. Every exercise runs in an isolated lab.',
  },
  {
    title: 'Beginner friendly, still serious',
    text: 'You start from networking basics and finish at an intermediate level, with feedback at every stage.',
  },
]

const tracks = [
  {
    weeks: 'Weeks 1–4',
    title: 'Foundations and network VAPT',
    topics: [
      'The VAPT lifecycle, scope and rules of engagement',
      'Building your own isolated hacking lab',
      'OSINT, host discovery and Nmap enumeration',
      'Vulnerability scanning and manual validation',
      'Risk rating with CVSS',
    ],
  },
  {
    weeks: 'Weeks 5–8',
    title: 'Web application testing',
    topics: [
      'Intercepting traffic with Burp Suite and OWASP ZAP',
      'Access control and IDOR',
      'SQL injection, XSS and CSRF',
      'SSRF and business logic flaws',
      'Mapping findings to the OWASP Top 10',
    ],
  },
  {
    weeks: 'Weeks 9–10',
    title: 'API security',
    topics: [
      'JWT, OAuth 2.0 and API authentication',
      'Broken object-level authorization (BOLA)',
      'Mass assignment and excessive data exposure',
      'The OWASP API Security Top 10',
    ],
  },
  {
    weeks: 'Weeks 11–12',
    title: 'Capstone engagement',
    topics: [
      'Plan an end-to-end engagement from a scope',
      'Test across network, web and API',
      'Retest fixes and write the final report',
      'Present your findings to the panel',
    ],
  },
]

const week = [
  {
    when: '2 days a week',
    title: 'Training days',
    text: 'Instructor-led sessions: the concept, a live demonstration of the workflow and tools, then a guided lab.',
    lead: true,
  },
  {
    when: 'Rest of the week',
    title: 'Practice days',
    text: "You repeat the week's techniques on your own on lab targets, and keep notes and evidence of what you find.",
    lead: false,
  },
  {
    when: 'Rest of the week',
    title: 'Project days',
    text: 'Assignments and mini-assessments on network, web and API targets, building toward your capstone report.',
    lead: false,
  },
]

const tools = ['Burp Suite', 'OWASP ZAP', 'Nmap', 'Wireshark', 'Postman', 'OpenVAS', 'Kali Linux']

export function Careers() {
  useDocumentMeta({
    title: 'Careers',
    description:
      'Join the TriOpSecurity 3-month VAPT internship: hands-on network, web and API penetration testing, ending with a real capstone engagement and report.',
  })

  const applyMail = mailto('general', 'VAPT Internship application')

  return (
    <>
      <PageHeader
        title="Learn offensive security by doing it"
        description="Our 3-month VAPT internship takes you from networking basics to testing web apps and APIs, and ends with a full engagement you plan, run and report yourself."
      >
        <div className="flex flex-wrap items-center gap-4">
          <StatusBadge status={internship.status} />
          <p className="text-base text-slate-400">
            For students and working professionals moving into security.
          </p>
        </div>
      </PageHeader>

      {/* Program at a glance */}
      <section aria-label="Program at a glance" className="border-b border-line">
        <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal
              key={f.unit}
              delay={i * 0.05}
              className="border-line py-10 pl-5 odd:border-r odd:pl-0 [&:nth-child(-n+2)]:border-b lg:border-r lg:py-14 lg:pl-[2vw] lg:[&:nth-child(3)]:pl-[2vw] lg:last:border-r-0 lg:[&:nth-child(-n+2)]:border-b-0"
            >
              <dt className="sr-only">{f.unit}</dt>
              <dd>
                <span className="block text-[clamp(2.75rem,5vw,4.5rem)] font-extrabold leading-none tracking-[-0.04em] text-slate-50">
                  {f.value}
                  <span className="ml-2 text-lg font-semibold tracking-normal text-accent-soft lg:text-xl">
                    {f.unit}
                  </span>
                </span>
                <span className="mt-3 block text-sm text-slate-400">{f.note}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Why join */}
      <section className="container-page py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              title="Why intern at TriOpSecurity"
              description="A practical program built by people who do this work, not a video course with a quiz at the end."
            />
          </div>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.04} className="border-t border-line py-7">
                <p className="font-mono text-sm text-accent-soft">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-100">{r.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-400">{r.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Curriculum highlights */}
      <section className="border-t border-line bg-ink-900/40">
        <div className="container-page pt-20 lg:pt-28">
          <SectionHeading
            title="What you'll learn"
            description="Highlights from the 12-week syllabus. The full week-by-week plan is shared with accepted interns."
          />
        </div>
        <ol className="container-page mt-12 pb-12 lg:pb-16">
          {tracks.map((t) => (
            <Reveal
              as="li"
              key={t.title}
              className="grid gap-6 border-t border-line py-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-12"
            >
              <div>
                <p className="font-mono text-sm text-slate-500">{t.weeks}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-slate-50 lg:text-3xl">
                  {t.title}
                </h3>
              </div>
              <ul className="grid gap-x-8 gap-y-3 text-base leading-relaxed text-slate-300 md:grid-cols-2 lg:pt-1 lg:text-lg">
                {t.topics.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span
                      className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-accent-soft"
                      aria-hidden="true"
                    />
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* How a week works */}
      <section className="border-t border-line">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-28">
          <SectionHeading
            title="How a week works"
            description="Two training days teach the week's topic. The other days are for practising it and building real project work."
          />
          <Reveal>
            <ol className="grid gap-x-6 gap-y-10 md:grid-cols-3">
              {week.map((d) => (
                <li key={d.title}>
                  <span
                    className={d.lead ? 'block h-1 rounded-full bg-accent' : 'block h-1 rounded-full bg-slate-700'}
                    aria-hidden="true"
                  />
                  <p className="mt-5 font-mono text-sm text-accent-soft">{d.when}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-100">{d.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-400">{d.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14 border-t border-line pt-10">
              <h3 className="text-base font-semibold text-slate-100">Tools you'll work with</h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-base text-slate-300">
                {tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Apply */}
      <section className="border-t border-line">
        <div className="container-page grid gap-10 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-24">
          <SectionHeading title="How to join" />
          <Reveal>
            <p className="max-w-[64ch] text-lg leading-relaxed text-slate-300">
              {company.internshipApplyUrl
                ? "Applications are open for the first cohort, for students and working professionals. Fill in the form with your details, your background, and why you want to get into offensive security. We review every application and reply by email."
                : "The internship is still being prepared, and we're taking expressions of interest for the first cohort. Email us with a few lines about yourself: what you're studying or working on, and why you want to get into offensive security."}
            </p>
            {company.internshipApplyUrl ? (
              <div className="mt-8">
                <Button href={company.internshipApplyUrl} external size="lg" className="px-7 py-4 text-lg">
                  Apply now <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </Button>
                <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-slate-500">
                  The application form is hosted on Google Forms and takes about 10 minutes.
                  Your answers go to TriOpSecurity through Google; this website itself stores
                  nothing.
                </p>
              </div>
            ) : (
              applyMail && (
                <div className="mt-8">
                  <Button href={applyMail} size="lg" className="px-7 py-4 text-lg">
                    <Mail className="h-5 w-5" aria-hidden="true" /> Register your interest
                  </Button>
                </div>
              )
            )}
          </Reveal>
        </div>
      </section>

      <CallToAction
        title="Questions about the program?"
        body="Ask us about the schedule, the prerequisites or anything else. We'll answer honestly, including what isn't ready yet."
        subject="VAPT Internship question"
        actionLabel="Email us your question"
        secondary={{ to: '/about', label: 'About TriOpSecurity' }}
      />
    </>
  )
}
