import type { ReactNode } from 'react'

/** Top of a standalone page (/work, /experience, /toolkit): mono label, large title, one intro line. */
export function PageHeader({ label, title, intro }: { label: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <>
      <p className="wd sec-label mt-16 mb-0 d:mt-[72px]">{label}</p>
      <h1 className="wd t-case mt-3.5 mb-0 text-strong" style={{ animationDelay: '0.05s' }}>
        {title}
      </h1>
      {intro && (
        <p className="wd t-body-lg mt-6 mb-0 max-w-[620px] text-text-2" style={{ animationDelay: '0.15s' }}>
          {intro}
        </p>
      )}
    </>
  )
}
