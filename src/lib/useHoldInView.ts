import { useCallback, useEffect, useRef } from 'react'
import { jumpTo } from './smooth-scroll'

/** Slightly longer than the accordion's 400ms height transition. */
const HOLD_MS = 500
/** Room for the sticky navbar; same as scroll-margin-top in index.css. */
const NAV_SPACE = 100

/**
 * Keeps a list item where it is on screen while the items around it change height.
 * Scrolling by hand ends the hold at once. `offsetTop` is used because it ignores the reveal transform.
 */
export function useHoldInView() {
  const stop = useRef<(() => void) | undefined>(undefined)
  useEffect(() => () => stop.current?.(), [])

  return useCallback((list: HTMLElement | null, item: HTMLElement | null | undefined) => {
    stop.current?.()
    if (!list || !item) return
    const top = () => list.getBoundingClientRect().top + item.offsetTop
    const target = Math.max(top(), NAV_SPACE)
    const until = performance.now() + HOLD_MS
    let raf = 0

    const end = () => {
      cancelAnimationFrame(raf)
      for (const type of ['wheel', 'touchmove', 'keydown']) window.removeEventListener(type, end)
    }
    const step = () => {
      const moved = top() - target
      if (Math.abs(moved) >= 1) jumpTo(window.scrollY + moved)
      if (performance.now() < until) raf = requestAnimationFrame(step)
      else end()
    }
    for (const type of ['wheel', 'touchmove', 'keydown']) window.addEventListener(type, end, { passive: true })
    raf = requestAnimationFrame(step)
    stop.current = end
  }, [])
}
