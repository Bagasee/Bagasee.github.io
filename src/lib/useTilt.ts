import { useEffect, useRef } from 'react'

/**
 * Cursor tilt for the hero ID card (DESIGN.md v2 section 8): up to ±5deg with an
 * amber spotlight at the pointer. Written straight to the DOM inside
 * requestAnimationFrame, never through React state. Off on touch devices
 * (hover: none) and under prefers-reduced-motion.
 */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let px = 0.5
    let py = 0.3

    const paint = () => {
      raf = 0
      el.style.transform = `rotateX(${((0.5 - py) * 10).toFixed(2)}deg) rotateY(${((px - 0.5) * 10).toFixed(2)}deg)`
      el.style.setProperty('--mx', `${Math.round(px * 100)}%`)
      el.style.setProperty('--my', `${Math.round(py * 100)}%`)
    }
    const onMove = (e: PointerEvent) => {
      if (!canHover.matches || reduce.matches || e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
      py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
      if (!raf) raf = requestAnimationFrame(paint)
    }
    const onLeave = () => {
      cancelAnimationFrame(raf)
      raf = 0
      el.style.transform = ''
      el.style.setProperty('--mx', '50%')
      el.style.setProperty('--my', '30%')
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return ref
}
