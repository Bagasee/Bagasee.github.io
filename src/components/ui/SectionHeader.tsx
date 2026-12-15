import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeaderProps {
  id: string
  /** `01 / Selected work`, in mono accent */
  label: string
  title: ReactNode
  /** Optional small note on the right, e.g. "Select a project to preview" */
  aside?: ReactNode
}

export function SectionHeader({ id, label, title, aside }: SectionHeaderProps) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div>
        <p className="sec-label m-0">{label}</p>
        <h2 id={id} className="t-h2 mt-4 mb-0 text-strong">
          {title}
        </h2>
      </div>
      {aside && <p className="t-meta m-0 text-text-3">{aside}</p>}
    </Reveal>
  )
}
