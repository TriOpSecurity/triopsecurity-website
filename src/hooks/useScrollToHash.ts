import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * On navigation: scroll to the element matching the location hash (if any),
 * otherwise scroll to the top. Respects reduced-motion via CSS.
 */
export function useScrollToHash(): void {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      // Pages load as separate chunks, so the target may not exist yet:
      // keep looking for up to ~2 s before falling back to the top.
      let tries = 0
      let t = 0
      let target: HTMLElement | null = null
      // A ScrollTrigger refresh (it runs as the new page settles) cancels a smooth
      // scroll in progress, so for a short while after arriving, scroll again.
      const resume = () => target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      const seek = () => {
        target = document.getElementById(id)
        if (target) {
          resume()
          ScrollTrigger.addEventListener('refresh', resume)
          t = window.setTimeout(() => ScrollTrigger.removeEventListener('refresh', resume), 2000)
          return
        }
        if (++tries < 34) t = window.setTimeout(seek, 60)
        else window.scrollTo({ top: 0 })
      }
      t = window.setTimeout(seek, 60)
      return () => {
        window.clearTimeout(t)
        ScrollTrigger.removeEventListener('refresh', resume)
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
}
