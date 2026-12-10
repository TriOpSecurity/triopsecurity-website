import type { ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { LogoIntro } from './LogoIntro'
import DotGrid from '@/components/ui/reactbits/DotGrid'

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Site-wide interactive dot field, fixed behind every page. */}
      <div className="pointer-events-none fixed inset-0 -z-20" aria-hidden="true">
        <DotGrid
          baseColor="#26372b"
          activeColor="#63d019"
          dotSize={3}
          gap={22}
          proximity={130}
          strength={0.8}
          bounce={0.5}
          tension={0.4}
          returnDuration={0.8}
          shockRadius={280}
          shockStrength={3}
          swell={0.6}
          stretch={0.4}
          glow={0.4}
          fade={0.15}
          intro={false}
        />
      </div>
      <LogoIntro />
      <Navbar />
      <main id="main-content" className="flex-1 pt-[72px]">
        {children}
      </main>
      <Footer />
    </div>
  )
}
