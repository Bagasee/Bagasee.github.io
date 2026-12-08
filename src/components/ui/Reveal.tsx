import { useEffect, useRef, useState, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'li' | 'article' | 'figure'
  /** 'rise' marks a new section; 'lift' is reserved for the flagship screenshot. */
  variant?: 'rise' | 'lift'
}

/**
 * Plays once when the element enters the viewport (DESIGN.md 10).
 * The motion itself lives in CSS (.reveal), so prefers-reduced-motion
 * shows everything at once without any script involvement.
 */
export function Reveal({ children, className = '', as: Tag = 'div', variant = 'rise' }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`reveal reveal-${variant} ${className}`}
      data-shown={shown}
    >
      {children}
    </Tag>
  )
}
