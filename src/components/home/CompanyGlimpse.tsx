import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Building2, GraduationCap, Handshake, Wrench } from 'lucide-react'
import { services } from '@/data/services'
import { products } from '@/data/products'
import { getIcon } from '@/lib/icons'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StatusBadge } from '@/components/ui/Badge'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'

const HELLHOUND_URL = 'https://hellhound.triopsecurity.com/'

const tile =
  'flex h-full flex-col rounded-2xl border border-line bg-ink-800/60 p-6 shadow-card backdrop-blur-sm transition-colors duration-300 hover:border-accent/40 lg:p-7'

function TileHead({ icon, kicker, title }: { icon: ReactNode; kicker: string; title: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-ink-700/70 text-accent-soft">
        {icon}
      </span>
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">{kicker}</p>
        <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-slate-50">{title}</h3>
      </div>
    </div>
  )
}

function TileLink({ to, href, children }: { to?: string; href?: string; children: ReactNode }) {
  const cls =
    'mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-accent-soft'
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  ) : (
    <Link to={to ?? '/'} className={cls}>
      {children} <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  )
}

/**
 * A glimpse of the whole company on one screen: services, the enterprise
 * program, our tools, the internship and our research partner. Only states
 * facts the rest of the site already makes.
 */
export function CompanyGlimpse() {
  const ServicesIcon = getIcon('shield-check')

  return (
    <section className="container-page pb-20 pt-12 lg:pb-28 lg:pt-16" aria-labelledby="glimpse-title">
      <SectionHeading
        title={<span id="glimpse-title">TriOpSecurity at a glance</span>}
        description="Security testing services, a program for enterprise teams, tools we build ourselves, a training program and an open research partner, all under one roof."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* Services: the tall tile */}
        <Reveal className="md:row-span-2">
          <div className={tile}>
            <TileHead
              icon={<ServicesIcon className="h-5 w-5" aria-hidden="true" />}
              kicker="Services"
              title={`${services.length} ways we test`}
            />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
              Manual, authorized testing with tooling in support. Every engagement is scoped with
              you first.
            </p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {services.map((s) => {
                const Icon = getIcon(s.icon)
                return (
                  <li key={s.id}>
                    <Link
                      to={`/services#${s.id}`}
                      className="group flex items-center gap-3 py-3 text-[15px] text-slate-200 transition-colors hover:text-accent-soft"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
                      <span className="flex-1">{s.title}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-600 transition-colors group-hover:text-accent-soft"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
            <div className="mt-auto">
              <TileLink to="/pricing#service-pricing">See service pricing</TileLink>
            </div>
          </div>
        </Reveal>

        {/* Enterprise program: the featured tile */}
        <Reveal delay={0.06}>
          <div className={cn(tile, 'border-accent/40 bg-accent/[0.06]')}>
            <TileHead
              icon={<Building2 className="h-5 w-5" aria-hidden="true" />}
              kicker="For enterprises"
              title="Enterprise Program"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
              Web, API and network testing on an agreed cadence, with dedicated engagement
              coordination and access to our tools as they're released.
            </p>
            <div className="mt-auto">
              <TileLink to="/pricing#service-pricing">Compare what it covers</TileLink>
            </div>
          </div>
        </Reveal>

        {/* Tools */}
        <Reveal delay={0.12}>
          <div className={tile}>
            <TileHead
              icon={<Wrench className="h-5 w-5" aria-hidden="true" />}
              kicker="Products"
              title="Tools we build"
            />
            <ul className="mt-5 space-y-3">
              {products.map((p) => {
                const Icon = getIcon(p.icon)
                return (
                  <li key={p.id} className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-accent-soft" aria-hidden="true" />
                    <span className="flex-1 text-[15px] font-medium text-slate-200">{p.name}</span>
                    <StatusBadge status={p.status} />
                  </li>
                )
              })}
            </ul>
            <div className="mt-auto">
              <TileLink to="/products">See the tools</TileLink>
            </div>
          </div>
        </Reveal>

        {/* Internship */}
        <Reveal delay={0.06}>
          <div className={tile}>
            <TileHead
              icon={<GraduationCap className="h-5 w-5" aria-hidden="true" />}
              kicker="Careers"
              title="VAPT Internship"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
              A 3-month, hands-on program for new testers: two training days a week, practice and
              project work the rest, and a capstone engagement you plan, test and report.
            </p>
            <div className="mt-auto">
              <TileLink to="/careers">About the internship</TileLink>
            </div>
          </div>
        </Reveal>

        {/* Research partner */}
        <Reveal delay={0.12}>
          <div className={tile}>
            <TileHead
              icon={<Handshake className="h-5 w-5" aria-hidden="true" />}
              kicker="Strategic partner"
              title="Project Hellhound"
            />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
              An open-source offensive security organization building recon crawlers, protocol
              fuzzers and exploit automation. The public research engine alongside TriOpSecurity.
            </p>
            <div className="mt-auto">
              <TileLink href={HELLHOUND_URL}>Visit Project Hellhound</TileLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
