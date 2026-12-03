import { useScrollToHash } from '@/hooks/useScrollToHash'
import { useScrollTriggerRefresh } from '@/hooks/useScrollTriggerRefresh'

/** Side-effect-only component that manages scroll position on navigation. */
export function ScrollManager() {
  useScrollToHash()
  useScrollTriggerRefresh()
  return null
}
