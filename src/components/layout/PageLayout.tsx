import type { ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { LogoIntro } from './LogoIntro'

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <LogoIntro />
      <Navbar />
      <main id="main-content" className="flex-1 pt-[72px]">
        {children}
      </main>
      <Footer />
    </div>
  )
}
