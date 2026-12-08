import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'li' | 'article' | 'figure'
  /** 'rise' marks a new section; 'lift' is reserved for the flagship screenshot. */
  variant?: 'rise' | 'lift'
}

const variants = {
  rise: { initial: { opacity: 0, y: 8 }, duration: 0.4 },
  lift: { initial: { opacity: 0, scale: 0.98 }, duration: 0.6 },
} as const

/** Plays once when the element enters the viewport. Plain markup under reduced motion. */
export function Reveal({ children, className, as = 'div', variant = 'rise' }: RevealProps) {
  const reduce = useReducedMotion()
  if (reduce) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }
  const Tag = motion[as]
  const v = variants[variant]
  return (
    <Tag
      className={className}
      initial={v.initial}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: v.duration, ease: [0.2, 0, 0, 1] }}
    >
      {children}
    </Tag>
  )
}
