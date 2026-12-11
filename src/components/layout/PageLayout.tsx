import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { LogoIntro } from './LogoIntro'

// Visual effects load as separate chunks after the page renders, keeping the main bundle small.
const DotGrid = lazy(() => import('@/components/ui/reactbits/DotGrid'))
const GlowCursor = lazy(() => import('@/components/ui/reactbits/GlowCursor'))

const FINE_POINTER = '(hover: hover) and (pointer: fine)'

/** True on devices with a mouse or trackpad; false on touch screens. */
function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER)
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return fine
}

export function PageLayout({ children }: { children: ReactNode }) {
  const finePointer = useFinePointer()

  return (
    <div className="flex min-h-screen flex-col">
      {/* Site-wide interactive dot field, fixed behind every page. */}
      <div className="pointer-events-none fixed inset-0 -z-20" aria-hidden="true">
        <Suspense fallback={null}>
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
        </Suspense>
      </div>
      {/* Green light trail that follows the mouse. Above the page and navbar, below the
          logo intro; never intercepts clicks. Mouse devices only, so touch scrolling
          doesn't leave streaks. */}
      {finePointer && (
        <div className="pointer-events-none fixed inset-0 z-[60] mix-blend-screen" aria-hidden="true">
          <Suspense fallback={null}>
            <GlowCursor
              color="#63d019"
              intensity={1.1}
              trailWidth={2.5}
              linger={1}
              glow={1}
              hotspot={0.7}
              followSpeed={0.6}
              quality="medium"
            />
          </Suspense>
        </div>
      )}
      <LogoIntro />
      <Navbar />
      <main id="main-content" className="flex-1 pt-[72px]">
        {children}
      </main>
      <Footer />
    </div>
  )
}
