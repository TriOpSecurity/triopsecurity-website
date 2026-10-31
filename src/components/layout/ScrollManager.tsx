import { useScrollToHash } from '@/hooks/useScrollToHash'

/** Side-effect-only component that manages scroll position on navigation. */
export function ScrollManager() {
  useScrollToHash()
  return null
}
