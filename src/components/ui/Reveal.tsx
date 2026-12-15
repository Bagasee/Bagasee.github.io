import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { whenPageShown } from '../../lib/page-shown'

interface RevealProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  as?: 'div' | 'li' | 'article' | 'section' | 'ul'
  id?: string
  'aria-labelledby'?: string
}

const scrollTimelines = typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: view()')

/**
 * Scroll-tied reveal (DESIGN.md v2 section 8). Where the browser supports
 * scroll-driven animations the CSS class `.rv` does everything. Elsewhere an
 * IntersectionObserver flips data-shown once, and CSS transitions it in.
 * Reduced motion is handled entirely in CSS.
 */
export function Reveal({ children, className = '', style, as: Tag = 'div', id, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(scrollTimelines)

  useEffect(() => {
    const el = ref.current
    if (scrollTimelines || !el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    const cancel = whenPageShown(() => io.observe(el))
    return () => {
      cancel()
      io.disconnect()
    }
  }, [])

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} id={id} className={`rv ${className}`} style={style} data-shown={shown} {...rest}>
      {children}
    </Tag>
  )
}
