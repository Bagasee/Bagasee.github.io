import { useEffect, useRef, type RefObject } from 'react'

/**
 * Writes reading progress through `target` (0 when its top reaches 70% of the
 * viewport, 1 when its bottom reaches 60%) as a scaleY transform on the
 * element that receives the returned ref. Under reduced motion it is full.
 */
export function useScrollProgress<T extends HTMLElement>(target: RefObject<HTMLElement | null>): RefObject<T | null> {
  const bar = useRef<T>(null)
  useEffect(() => {
    const el = target.current
    const fill = bar.current
    if (!el || !fill) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    const update = () => {
      raf = 0
      if (reduce.matches) {
        fill.style.transform = 'scaleY(1)'
        return
      }
      const vh = window.innerHeight
      const r = el.getBoundingClientRect()
      const p = (0.7 * vh - r.top) / (r.height + 0.1 * vh)
      fill.style.transform = `scaleY(${Math.min(1, Math.max(0, p))})`
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduce.addEventListener('change', schedule)
    // The target can change height without a scroll (an accordion opening), so watch its size too
    const ro = new ResizeObserver(schedule)
    ro.observe(el)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduce.removeEventListener('change', schedule)
    }
  }, [target])
  return bar
}
