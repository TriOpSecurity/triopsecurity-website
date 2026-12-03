import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  BookOpenCheck,
  Building2,
  CreditCard,
  GraduationCap,
  HeartPulse,
  Landmark,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Wrench,
} from 'lucide-react'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { ContactSection } from '@/components/about/ContactSection'
import { Leadership, StrategicPartner } from '@/components/about/Leadership'
import { StatRing } from '@/components/about/StatRing'
import emblem from '@/assets/logo-emblem.png'

const stats = [
  { value: 3, label: 'In-house tools', text: 'Bounty Hunter, the TriOp VAPT Platform and TriOp ASM.' },
  { value: 3, label: 'Testing tracks', text: 'Networks, web applications and APIs.' },
  { value: 3, label: 'Month internship', text: 'A hands-on VAPT program for new testers.' },
  { value: 100, suffix: '%', label: 'Findings verified', text: 'Nothing reaches a report until a person has reproduced it.' },
]

const statements = [
  {
    title: 'Our mission',
    text: 'Help organizations understand their security risks through practical tools, responsible testing and clear technical advice.',
  },
  {
    title: 'Our vision',
    text: 'A safer digital environment, where good security assessment is within reach of more teams, not only the largest.',
  },
  {
    title: 'Our strength',
    text: 'The people who test are the people who build the tools, so every tool is shaped by real testing work.',
  },
]

const pillars = [
  { icon: BadgeCheck, title: 'Technical accuracy', text: 'Every finding is reproduced and precise. No speculation, no scanner noise passed off as results.' },
  { icon: ShieldCheck, title: 'Authorized testing', text: 'Offensive work happens only inside a written, agreed scope, and stops at its boundary.' },
  { icon: BookOpenCheck, title: 'Responsible research', text: 'What we discover is handled and disclosed carefully, following responsible research practice.' },
  { icon: Wrench, title: 'Practical remediation', text: 'Fixes are written for your stack and your team, so they can actually be applied.' },
  { icon: MessagesSquare, title: 'Honest communication', text: 'You hear about scope, progress and limitations plainly, including what we could not test.' },
  { icon: TrendingUp, title: 'Constant improvement', text: 'Methods and tools are updated as attack techniques change, engagement after engagement.' },
]

const sectors = [
  { icon: Rocket, label: 'SaaS & startups' },
  { icon: CreditCard, label: 'Fintech & payments' },
  { icon: ShoppingBag, label: 'E-commerce & retail' },
  { icon: HeartPulse, label: 'Healthcare' },
  { icon: GraduationCap, label: 'Education' },
  { icon: Landmark, label: 'Government & public sector' },
  { icon: Building2, label: 'Enterprises & IT services' },
]

export function AboutUs() {
  useDocumentMeta({
    title: 'About Us',
    description:
      'About TriOpSecurity: who we are, what we stand for, the people behind the work, our strategic partner Project Hellhound, and how to get in touch.',
  })

  return (
    <>
      <PageHeader
        title="About us"
        description="Our story, what we stand for, and the people behind the work."
      >
        <Link
          to={{ pathname: '/about', hash: '#contact' }}
          className="text-base font-medium text-accent-soft underline decoration-accent-soft/40 underline-offset-4 hover:decoration-accent-soft"
        >
          Get in touch ↓
        </Link>
      </PageHeader>

      {/* Who we are: visual + story */}
      <section className="container-page py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[5vw]">
          <Reveal className="relative mx-auto w-full max-w-[460px]">
            <div className="hero-orb relative grid aspect-square place-items-center">
              <div className="hero-orb__rings absolute inset-[8%] rounded-full" aria-hidden="true" />
              <img
                src={emblem}
                alt=""
                className="hero-orb__emblem relative w-[42%] select-none"
                draggable={false}
                decoding="async"
              />
            </div>
            <div className="absolute bottom-[6%] right-0 rounded-xl border border-line bg-ink-900/90 px-5 py-4 backdrop-blur-sm sm:-right-4">
              <p className="text-sm font-semibold text-slate-50">Authorized testing only</p>
              <p className="mt-0.5 text-sm text-slate-400">Written scope, every time.</p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-slate-50 sm:text-4xl lg:text-5xl">
              Offensive security, built and done in-house
            </h2>
            <div className="mt-7 max-w-[62ch] space-y-5 text-lg leading-relaxed text-slate-300">
              <p>
                TriOpSecurity is an early-stage cybersecurity company. We test web
                applications, APIs and networks by hand, approaching them the way a real
                attacker would, and we report only what we can prove.
              </p>
              <p>
                Alongside that work we build our own offensive tools and run a VAPT
                internship, so the knowledge we gain in the field becomes software and
                training others can use.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats band */}
      <section aria-label="TriOpSecurity in numbers" className="border-y border-line bg-ink-900/50">
        <div className="container-page py-20 lg:py-24">
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <li key={s.label} className="flex flex-col items-center text-center">
                <StatRing value={s.value} suffix={s.suffix} />
                <h3 className="mt-6 text-lg font-semibold text-slate-50">{s.label}</h3>
                <p className="mt-2 max-w-[28ch] text-base leading-relaxed text-slate-400">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mission / vision / strength */}
      <section className="container-page py-20 lg:py-28">
        <ol className="grid gap-12 md:grid-cols-3 md:gap-[3vw]">
          {statements.map((st, i) => (
            <Reveal as="li" key={st.title} delay={i * 0.06} className="border-t-2 border-accent/70 pt-8 first:border-accent">
              <p className="font-mono text-sm text-slate-500">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-slate-50 lg:text-3xl">{st.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-300">{st.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Six pillars */}
      <section className="border-t border-line">
        <div className="container-page py-20 lg:py-28">
          <SectionHeading
            title="Our six pillars"
            description="The commitments behind every engagement we run and every tool we ship."
          />
          <ul className="mt-14 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={(i % 3) * 0.05}
                className="group border-b border-r border-line p-8 transition-colors duration-300 hover:bg-ink-900/60 lg:p-10"
              >
                <p.icon
                  className="h-9 w-9 text-accent transition-transform duration-300 group-hover:-translate-y-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.015em] text-slate-50">{p.title}</h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-400">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Sectors */}
      <section className="border-t border-line bg-ink-900/40">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-28">
          <SectionHeading
            title="Who we work for"
            description="Any team running software that faces the internet. These are the sectors where that risk is sharpest."
          />
          <ul className="flex flex-wrap gap-3 self-center">
            {sectors.map((s, i) => (
              <Reveal
                as="li"
                key={s.label}
                delay={i * 0.04}
                className="flex items-center gap-3 rounded-full border border-line bg-ink-950/60 py-3 pl-4 pr-6 text-base font-medium text-slate-200 transition-colors hover:border-accent/50 hover:text-slate-50"
              >
                <s.icon className="h-5 w-5 text-accent-soft" strokeWidth={1.75} aria-hidden="true" />
                {s.label}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Leadership />
      <StrategicPartner />

      <ContactSection />
    </>
  )
}
