import { Reveal } from '@/components/ui/Reveal'

/** Who we are: one statement on the left, the plain detail on the right. */
export function CompanyIntro() {
  return (
    <section className="container-page py-20 lg:py-28">
      <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[4vw]">
        <p className="text-2xl font-medium leading-[1.25] tracking-[-0.02em] text-slate-100 sm:text-3xl sm:leading-[1.25] lg:text-[2.6rem] lg:leading-[1.2]">
          We're an offensive-security team. We test web apps, APIs and networks by
          hand, and we build our own tools to do it better.
        </p>
        <p className="max-w-[56ch] text-base leading-relaxed text-slate-400 lg:text-lg">
          TriOpSecurity is an early-stage company. We help teams without an in-house
          security function understand their real exposure, with authorized testing and
          clear, actionable findings. Our three tools and our internship program are still
          in development, and we say so plainly.
        </p>
      </Reveal>
    </section>
  )
}
