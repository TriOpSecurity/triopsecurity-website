import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface Leader {
  name: string
  role: string
  handle?: string
  bio: string[]
  focus: string[]
  link?: { label: string; href: string }
}

/** Only verified, publicly stated information. */
const leaders: Leader[] = [
  {
    name: 'Abhay Pandya',
    role: 'Founder, TriOpSecurity',
    bio: [
      'Cybersecurity analyst, penetration tester and red teamer from Ahmedabad, Gujarat. Certified Information and Offensive Security Expert (CIOSE), with ten certifications across offensive security, networking and cloud.',
      'Winner of the Live Bug Bounty Championship 2026. He builds VAPT automation, including an MCP server for VAPT workflows and SiteShow, a web and API vulnerability scanner.',
    ],
    focus: ['VAPT', 'Red team operations', 'Web application security', 'Network security'],
    link: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abhay-pandya-149687236/',
    },
  },
  {
    name: 'Sree Danush S',
    role: 'Co-Founder, TriOpSecurity · Founder, Project Hellhound',
    handle: 'l4zz3rj0d',
    bio: [
      'Security researcher, offensive tool builder and bug bounty hunter from Tamil Nadu, India.',
      'He specializes in autonomous offensive security agents, web penetration testing automation, and AI/LLM security research.',
    ],
    focus: ['Offensive security', 'Autonomous agents', 'Bug bounty', 'AI / LLM research', 'Tool architecture'],
  },
]

const HELLHOUND_URL = 'https://hellhound.triopsecurity.com/'

export function Leadership() {
  return (
    <section aria-label="Leadership" className="border-b border-line">
      <div className="container-page pt-20 lg:pt-28">
        <SectionHeading
          title="Leadership"
          description="The people behind TriOpSecurity."
        />
      </div>
      <ol className="container-page mt-12 pb-8 lg:pb-12">
        {leaders.map((l) => (
          <Reveal
            as="li"
            key={l.name}
            className="grid gap-6 border-t border-line py-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-16"
          >
            <div>
              <p className="text-sm font-medium text-accent-soft">{l.role}</p>
              <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-slate-50 lg:text-4xl">
                {l.name}
              </h3>
              {l.handle && (
                <p className="mt-2 font-mono text-sm text-slate-500">@{l.handle}</p>
              )}
            </div>
            <div>
              <div className="max-w-[68ch] space-y-4 text-lg leading-relaxed text-slate-300">
                {l.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400" aria-label="Focus areas">
                  {l.focus.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-accent-soft" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                {l.link && (
                  <a
                    href={l.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-base font-medium text-slate-200 underline decoration-slate-600 underline-offset-4 hover:text-accent-soft hover:decoration-accent-soft"
                  >
                    {l.link.label}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

export function StrategicPartner() {
  return (
    <section
      aria-label="Strategic partner"
      className="relative isolate overflow-hidden border-b border-line bg-ink-900/40"
    >
      <div className="container-page grid gap-10 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-28">
        <SectionHeading
          title="Strategic partner"
          description="Open-source research on one side, commercial testing on the other."
        />
        <Reveal>
          <p className="text-[clamp(2rem,4vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-slate-50">
            Project Hellhound
          </p>
          <p className="mt-3 font-mono text-base text-accent-soft">We build what we think.</p>
          <p className="mt-6 max-w-[64ch] text-lg leading-relaxed text-slate-300">
            An open-source offensive security organization that builds reconnaissance
            crawlers, protocol fuzzers and exploit automation for bug bounty hunters,
            pentesters and researchers. Project Hellhound is the public research engine
            alongside TriOpSecurity.
          </p>
          <div className="mt-8">
            <Button href={HELLHOUND_URL} variant="secondary" external>
              Visit Project Hellhound <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
