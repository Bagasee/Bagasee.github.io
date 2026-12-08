import type { ReactNode } from 'react'

interface SectionTitleProps {
  id: string
  /** Two-digit number for the sections the navbar points to; omitted elsewhere. */
  num?: string
  children: ReactNode
  className?: string
}

/** `01  ▬  Selected work`: mono number, the amber tick, sentence-case title. */
export function SectionTitle({ id, num, children, className = '' }: SectionTitleProps) {
  return (
    <h2 id={id} className={`sec-title t-h2 m-0 ${className}`}>
      {num && (
        <span aria-hidden="true" className="num t-meta">
          {num}
        </span>
      )}
      <span aria-hidden="true" className="tick" />
      <span>{children}</span>
    </h2>
  )
}
