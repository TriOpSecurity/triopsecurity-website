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
      <PageHeader plain title={title} description={intro} />
      <section className="container-page grid gap-10 py-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[4vw] lg:py-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm text-slate-500">Last updated</p>
          <p className="mt-1 text-base text-slate-200">{lastUpdated}</p>
          <p className="mt-8 max-w-[36ch] text-sm leading-relaxed text-slate-500">
            This is general starter content for {company.name} and has not been reviewed by
            a legal professional. It should be reviewed and tailored before being relied on.
          </p>
        </div>
        <div className="max-w-[72ch] space-y-10">{children}</div>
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
    <section className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-semibold tracking-[-0.015em] text-slate-50">{heading}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-400">{children}</div>
    </section>
  )
}
