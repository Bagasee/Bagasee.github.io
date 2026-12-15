import Lenis from 'lenis'

let lenis: Lenis | null = null

/** Start Lenis smooth scrolling unless the user prefers reduced motion. */
export function startSmoothScroll(): () => void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.12, smoothWheel: true, autoRaf: true })
  }

  // Handle in-page anchors so they respect the sticky navbar in both modes.
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
    const anchor = (event.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
    if (!anchor) return
    const hash = anchor.getAttribute('href') ?? ''
    if (hash.length < 2) return
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!target) return
    event.preventDefault()
    scrollToElement(target)
    history.pushState(null, '', hash)
    // Move focus for keyboard and screen-reader users.
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }
  document.addEventListener('click', onClick)

  return () => {
    document.removeEventListener('click', onClick)
    lenis?.destroy()
    lenis = null
  }
}

/** Move to a position at once, without Lenis easing towards an older target. */
export function jumpTo(y: number) {
  if (lenis) lenis.scrollTo(y, { immediate: true })
  else window.scrollTo({ top: y, behavior: 'instant' })
}

export function scrollToElement(target: HTMLElement) {
  const isTop = target.id === 'top'
  if (lenis) {
    // Lenis already honours the target's scroll-margin-top (set in index.css).
    lenis.scrollTo(isTop ? 0 : target)
  } else if (isTop) {
    window.scrollTo({ top: 0 })
  } else {
    target.scrollIntoView()
  }
}
