import { useSyncExternalStore } from 'react'

const fmt = (() => {
  try {
    return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Jakarta' })
  } catch {
    return null
  }
})()

const read = () => (fmt ? fmt.format(new Date()) : '')

/** Current time in Asia/Jakarta (HH:MM), refreshed every 30 seconds. Text only, no motion. */
export function useJakartaClock(): string {
  return useSyncExternalStore(
    (cb) => {
      const id = window.setInterval(cb, 30_000)
      return () => window.clearInterval(id)
    },
    read,
    () => '',
  )
}
