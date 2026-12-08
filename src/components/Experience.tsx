import { useRef } from 'react'
import { experience, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { useScrollProgress } from '../lib/useScrollProgress'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

/** Glass cards on a timeline whose amber line fills as the section is read. */
export function Experience() {
  const { pick, real } = useT()
  const listRef = useRef<HTMLOListElement>(null)
  const fillRef = useScrollProgress<HTMLDivElement>(listRef)

  return (
    <section id="experience" aria-labelledby="experience-title" className="container-x pt-28 d:pt-40">
      <SectionHeader id="experience-title" label={pick(ui.sections.experience.label)} title={pick(ui.sections.experience.title)} />

      <ol ref={listRef} className="relative m-0 mt-14 flex max-w-[880px] list-none flex-col gap-6 p-0 pl-10">
        <div aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-0.5 rounded-full bg-line" />
        <div
          ref={fillRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-0.5 origin-top rounded-full"
          style={{ transform: 'scaleY(0)', background: 'linear-gradient(180deg, var(--grad-1), var(--grad-2), var(--grad-3))' }}
        />
        {experience.map((job) => {
          const note = real(job.companyNote)
          const summary = real(job.summary)
          return (
            <Reveal as="li" key={`${job.company}-${job.role}`} className="relative">
              <span aria-hidden="true" className="absolute top-7 -left-10 size-4 rounded-full border-2 border-accent bg-bg" />
              <article className="glass lift rounded-[18px] p-6 d:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="t-h3 m-0">{job.role}</h3>
                  <p className="t-meta m-0 text-accent">
                    {job.current && <span className="sr-only">{pick(ui.labels.current)}: </span>}
                    {pick(job.period)}
                  </p>
                </div>
                <p className="mt-1.5 mb-0 text-sm text-text-2">
                  {job.company}
                  {note ? ` · ${note}` : ''}
                </p>
                {summary ? (
                  <p className="t-body mt-4 mb-0 max-w-[65ch] text-text-2">{summary}</p>
                ) : (
                  <ul className="t-body mt-4 mb-0 flex list-disc flex-col gap-2 pl-5 text-text-2 marker:text-text-3">
                    {job.points.map((pt, j) => (
                      <li key={j}>{pick(pt)}</li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}
