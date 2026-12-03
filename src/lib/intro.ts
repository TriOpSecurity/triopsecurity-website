/**
 * Shared state for the one-time animated logo intro.
 *
 * Decided once, at module load, so every component agrees on it during the
 * first render: the intro plays on the first page view of a browser session,
 * never for visitors who prefer reduced motion, and can be skipped with
 * `?nointro` in the URL (useful for screenshots and testing).
 */
const STORAGE_KEY = 'triop-intro-seen'
const DONE_EVENT = 'triop:intro-done'
const HANDOFF_EVENT = 'triop:intro-handoff'

function decide(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    if (new URLSearchParams(window.location.search).has('nointro')) return false
    if (window.sessionStorage.getItem(STORAGE_KEY)) return false
  } catch {
    return false
  }
  return true
}

export const introWillPlay = decide()

if (typeof document !== 'undefined') {
  document.documentElement.dataset.intro = introWillPlay ? 'playing' : 'done'
}

export function isIntroPlaying(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.intro === 'playing'
}

/** Mark the intro finished and notify anything waiting on it. */
export function finishIntro(): void {
  if (!isIntroPlaying()) return
  document.documentElement.dataset.intro = 'done'
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    /* storage unavailable: the intro will simply play again next visit */
  }
  window.dispatchEvent(new Event(DONE_EVENT))
}

/** Signal that the logo is handing off to the navbar and the page may enter. */
export function announceIntroHandoff(): void {
  window.dispatchEvent(new Event(HANDOFF_EVENT))
}

/**
 * Run `cb` once, when the page may start its entrance: at the intro's hand-off
 * (or its end, if skipped), or immediately when no intro is playing.
 */
export function onIntroDone(cb: () => void): () => void {
  if (!isIntroPlaying()) {
    cb()
    return () => {}
  }
  let fired = false
  const handler = () => {
    if (fired) return
    fired = true
    cleanup()
    cb()
  }
  const cleanup = () => {
    window.removeEventListener(DONE_EVENT, handler)
    window.removeEventListener(HANDOFF_EVENT, handler)
  }
  window.addEventListener(DONE_EVENT, handler)
  window.addEventListener(HANDOFF_EVENT, handler)
  return cleanup
}
