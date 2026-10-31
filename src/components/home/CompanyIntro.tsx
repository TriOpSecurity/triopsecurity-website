import { Reveal } from '@/components/ui/Reveal'

export function CompanyIntro() {
  return (
    <section className="border-t border-line">
      <div className="container-page py-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4 justify-center">Who we are</p>
          <p className="text-xl leading-relaxed text-slate-300 sm:text-2xl">
            TriOpSecurity is a cybersecurity startup building offensive security tools and
            delivering practical security services — from vulnerability assessment to
            red-team exercises.
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-400">
            We help organizations understand their exposure and make informed security
            decisions, with a focus on realistic, authorized testing and clear, actionable
            findings.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
