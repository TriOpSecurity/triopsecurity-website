import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Keeps ScrollTrigger's cached start/end positions accurate. Triggers are
 * created when a route's sections mount, but layout keeps shifting afterwards
 * (web fonts finish loading, images decode, the scroll resets to the top on
 * navigation). Without a recompute, positions go stale and reveals either all
 * fire at once on load or never fire while scrolling. We refresh after each
 * route paints, once on window load, and once fonts are ready.
 */
export function useScrollTriggerRefresh(): void {
  const { pathname } = useLocation()

  // After the new route has painted (and scroll-to-top has run), recompute.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => ScrollTrigger.refresh())
    })
    return () => window.cancelAnimationFrame(id)
  }, [pathname])

  // Late layout shifts on the very first load.
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {})
    }
    // Pages arrive as lazy chunks after the route changes, so also recompute
    // whenever the page height settles after a change.
    let timer = 0
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150)
    })
    observer.observe(document.body)
    return () => {
      window.removeEventListener('load', onLoad)
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])
}
