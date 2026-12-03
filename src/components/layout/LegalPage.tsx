import type { ReactNode } from 'react'
import { company } from '@/data/company'
import { PageHeader } from '@/components/ui/PageHeader'

interface LegalPageProps {
  title: string
  lastUpdated: string
  intro: string
  children: ReactNode
}

/** Shared layout + typography for legal/policy pages. */
export function LegalPage({ title, lastUpdated, intro, children }: LegalPageProps) {
  return (
    <>
      <PageHeader plain eyebrow="Legal" title={title} description={intro} />
      <section className="container-page py-14">
        <p className="text-sm text-slate-500">Last updated: {lastUpdated}</p>
        <div className="mt-8 max-w-3xl space-y-8">{children}</div>
        <p className="mt-12 max-w-3xl rounded-xl border border-line bg-ink-800/40 px-5 py-4 text-sm text-slate-400">
          This document is provided as general starter content for {company.name} and has
          not been reviewed by a legal professional. It should be reviewed and tailored
          before being relied upon.
        </p>
      </section>
    </>
  )
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string
  children: ReactNode
}) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-slate-100">{heading}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-400">{children}</div>
    </section>
  )
}
