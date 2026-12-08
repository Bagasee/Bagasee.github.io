import { motion, useReducedMotion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { experience, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

/**
 * Date column + thin line + role column. The part of the line already scrolled
 * past turns amber (reading progress); the current role carries the tick.
 */
export function Experience() {
  const { pick, real } = useT()
  const reduce = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] })

  return (
    <section id="experience" aria-labelledby="experience-title" className="container-x pt-[72px] lg:pt-[144px]">
      <Reveal>
        <SectionTitle id="experience-title" num="02">
          {pick(ui.sections.experience.title)}
        </SectionTitle>
      </Reveal>

      <ol ref={listRef} className="relative m-0 mt-12 list-none p-0">
        {/* the line sits between the date column and the role column */}
        <div aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-px bg-line lg:left-[calc(25%-12px)]" />
        <motion.div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-0 w-px origin-top bg-accent lg:left-[calc(25%-12px)]"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />

        {experience.map((job, i) => {
          const note = real(job.companyNote)
          return (
            <Reveal
              as="li"
              key={`${job.company}-${job.role}`}
              className={`relative grid grid-cols-1 gap-x-6 pl-6 lg:grid-cols-12 lg:pl-0 ${i === experience.length - 1 ? '' : 'pb-14'}`}
            >
              <div className="lg:col-span-3 lg:pr-6">
                <span className="t-meta flex items-center gap-3 text-text-3 lg:pt-2">
                  {job.current && (
                    <>
                      <span aria-hidden="true" className="tick absolute top-[0.7em] left-[-7.5px] lg:static" />
                      <span className="sr-only">{pick(ui.labels.current)}: </span>
                    </>
                  )}
                  <span className={job.current ? 'text-text' : undefined}>{pick(job.period)}</span>
                </span>
              </div>
              <div className="mt-2 lg:col-span-9 lg:mt-0 lg:pl-3">
                <h3 className="t-h3 m-0">{job.role}</h3>
                <p className="t-ui mt-1 mb-0 text-text-2">
                  {job.company}
                  {note ? ` · ${note}` : ''}
                </p>
                <ul className="t-body measure mt-4 mb-0 flex list-disc flex-col gap-2 pl-5 text-text-2 marker:text-text-3">
                  {job.points.map((pt, j) => (
                    <li key={j}>{pick(pt)}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}
