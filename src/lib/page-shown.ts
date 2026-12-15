import { useEffect } from 'react'

/** Tells the cover (src/intro/intro.js) that the page is rendered and may be shown. */
export function usePageReady() {
  useEffect(() => {
    document.dispatchEvent(new Event('page:ready'))
  }, [])
}

/** Runs `start` now, or once the preloader or curtain starts to clear. Returns a cleanup. */
export function whenPageShown(start: () => void): () => void {
  if (!document.documentElement.hasAttribute('data-hold')) {
    start()
    return () => {}
  }
  document.addEventListener('page:shown', start, { once: true })
  return () => document.removeEventListener('page:shown', start)
}
