import type { HTMLAttributes } from 'react'

/** Orange studio panel: text on the left, a 440px glass box on the right; stacked on phones. */
export function StudioPanel({ as: Tag = 'div', className = '', ...rest }: HTMLAttributes<HTMLElement> & { as?: 'div' | 'section' }) {
  return (
    <Tag
      className={`studio contact-panel grid grid-cols-1 items-center gap-10 rounded-[32px] px-6 py-12 sm:px-10 d:grid-cols-[minmax(0,1fr)_440px] d:gap-14 d:px-14 ${className}`}
      {...rest}
    />
  )
}
