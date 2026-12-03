import { useEffect, useRef, useState } from 'react'
import emblem from '@/assets/logo-emblem.png'
import wordmark from '@/assets/logo-wordmark.png'
import { announceIntroHandoff, finishIntro, introWillPlay } from '@/lib/intro'
import './logo-intro.css'

/** When the reveal is complete and the hand-off to the navbar starts (ms). */
const HANDOFF_AT = 2550
const FLIGHT_MS = 700
const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)'

/**
 * Animated logo intro, played once per browser session:
 * a spark lights, the emblem outline draws in, the chrome emblem resolves
 * with a light sweep, the wordmark is revealed, then the wordmark flies up
 * and lands exactly on the navbar logo while the backdrop clears.
 * Click or press any key to skip.
 */
export function LogoIntro() {
  const [visible, setVisible] = useState(introWillPlay)
  const rootRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (!visible) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    let done = false
    const end = () => {
      if (done) return
      done = true
      finishIntro()
      setVisible(false)
    }

    const handoff = window.setTimeout(() => {
      const root = rootRef.current
      const word = wordRef.current
      const target = document.querySelector<HTMLElement>('header [data-nav-logo]')
      root?.classList.add('is-leaving')
      announceIntroHandoff()

      if (!word || !target) {
        window.setTimeout(end, FLIGHT_MS)
        return
      }
      const from = word.getBoundingClientRect()
      const to = target.getBoundingClientRect()
      const scale = to.height / from.height
      const dx = to.left - from.left
      const dy = to.top - from.top
      const flight = word.animate(
        [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }],
        { duration: FLIGHT_MS, easing: EASE, fill: 'forwards' },
      )
      flight.onfinish = end
    }, HANDOFF_AT)

    const safety = window.setTimeout(end, HANDOFF_AT + FLIGHT_MS + 600)
    window.addEventListener('keydown', end, { once: true })

    return () => {
      window.clearTimeout(handoff)
      window.clearTimeout(safety)
      window.removeEventListener('keydown', end)
      document.body.style.overflow = previousOverflow
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      ref={rootRef}
      className="logo-intro"
      aria-hidden="true"
      onClick={() => {
        finishIntro()
        setVisible(false)
      }}
    >
      <div className="logo-intro__backdrop" />
      <div className="logo-intro__lockup">
        <div className="logo-intro__mark">
          <div className="logo-intro__spark" />
          <svg viewBox="0 0 512 429">
            <path pathLength={1} d="M30 112 L482 112 L256 418 Z" />
            <path pathLength={1} d="M184 104 L256 14 L328 104" />
            <path pathLength={1} d="M120 150 L392 150" />
            <path pathLength={1} d="M256 150 L256 360" />
          </svg>
          <img src={emblem} alt="" draggable={false} />
          <div
            className="logo-intro__sheen"
            style={{ WebkitMaskImage: `url(${emblem})`, maskImage: `url(${emblem})` }}
          />
        </div>
        <img
          ref={wordRef}
          src={wordmark}
          alt=""
          draggable={false}
          className="logo-intro__word"
        />
        <p className="logo-intro__tag">Authorized offensive security</p>
      </div>
    </div>
  )
}
