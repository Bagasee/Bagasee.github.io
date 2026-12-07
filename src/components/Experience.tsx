import { motion, useReducedMotion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { experience, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'

const pastDotColors = ['var(--tan)', 'var(--cor)', 'var(--sky)', 'var(--mint)']

export function Experience() {
  const { pick } = useT()
  const reduce = useReducedMotion()
  const timelineRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 55%'] })

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      style={{
        background:
          'radial-gradient(ellipse 50% 60% at 0% 30%, color-mix(in srgb, var(--acc) 10%, transparent), transparent 70%), radial-gradient(ellipse 40% 50% at 100% 90%, color-mix(in srgb, var(--cor) 8%, transparent), transparent 70%), var(--bg)',
      }}
    >
      <div className="container-x sec-y grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Reveal className="md:sticky md:top-28">
            <div className="eyebrow">{pick(ui.sections.experience.eyebrow)}</div>
            <h2 id="experience-title" className="h2 mt-3.5 mb-4">
              {pick(ui.sections.experience.title)}
            </h2>
            <p className="m-0 text-[15px] leading-6 text-var">{pick(ui.sections.experience.description)}</p>
          </Reveal>
        </div>

        <ol ref={timelineRef} className="relative m-0 list-none pl-9 md:col-span-8">
          {/* base track + gradient fill that follows scroll */}
          <div aria-hidden className="absolute top-2 bottom-2 left-[7px] w-0.5 rounded-sm bg-ol" />
          <motion.div
            aria-hidden
            className="absolute top-2 bottom-2 left-[7px] w-0.5 origin-top rounded-sm"
            style={{
              background: 'linear-gradient(180deg, var(--g1), var(--g2) 40%, var(--g3) 70%, var(--ol))',
              scaleY: reduce ? 1 : scrollYProgress,
            }}
          />

          {experience.map((job, i) => {
            const last = i === experience.length - 1
            const dotColor = pastDotColors[(i - 1 + pastDotColors.length) % pastDotColors.length]
            return (
              <Reveal as="li" key={`${job.company}-${job.role}`} className={`relative ${last ? '' : 'pb-12'}`}>
                {job.current ? (
                  <span
                    aria-hidden
                    className="absolute top-1 -left-9 size-4 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, var(--brand-1), var(--brand-3))',
                      boxShadow: '0 0 0 5px color-mix(in srgb, var(--acc) 22%, transparent), 0 0 24px var(--brand-glow)',
                    }}
                  />
                ) : (
                  <span
                    aria-hidden
                    className="absolute top-1.5 left-[-33px] size-2.5 rounded-full bg-bg"
                    style={{ border: `2px solid ${dotColor}` }}
                  />
                )}
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="m-0 font-display text-xl font-semibold md:text-[22px]">{job.role}</h3>
                  {job.current ? (
                    <span className="mono rounded-full bg-[color-mix(in_srgb,var(--acc)_12%,transparent)] px-2.5 py-[3px] text-xs text-acc">
                      {pick(job.period)}
                    </span>
                  ) : (
                    <span className="mono pt-1 text-xs text-ol2">{pick(job.period)}</span>
                  )}
                </div>
                <div className="mt-1 text-[15px] text-var">
                  {job.company} · {pick(job.companyNote)}
                </div>
                <ul className="mt-4 mb-0 flex list-disc flex-col gap-2 pl-[18px] text-[15px] leading-6 text-var marker:text-ol2">
                  {job.points.map((pt, j) => (
                    <li key={j}>{pick(pt)}</li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
