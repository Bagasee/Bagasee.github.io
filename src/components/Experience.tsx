import { useId, useRef, useState } from 'react'
import { type Experience as Job, experience, experienceSlug, projectsBySlug, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { useHoldInView } from '../lib/useHoldInView'
import { useScrollProgress } from '../lib/useScrollProgress'
import { BrandLogo } from './ui/BrandLogo'
import { Reveal } from './ui/Reveal'
import { PillLink } from './ui/PillLink'
import { SectionHeader } from './ui/SectionHeader'
import { TwoTone } from './ui/TwoTone'

/** The CMS stores a slug; a full path (content/projects/x.md) is accepted too. */
const slugOf = (value: string) => value.trim().replace(/^.*\//, '').replace(/\.md$/, '')

/** Logo chips for the tools of a position. */
export function StackChips({ job, className = '' }: { job: Job; className?: string }) {
  const { pick } = useT()
  const stack = (job.stack ?? []).filter((s) => s.label?.trim())
  if (stack.length === 0) return null
  return (
    <ul aria-label={pick(ui.sections.experience.stack)} className={`m-0 flex list-none flex-wrap gap-2 p-0 ${className}`}>
      {stack.map((tool) => (
        <li key={`${tool.icon}-${tool.label}`} className="exp-tag">
          <BrandLogo icon={tool.icon} image={tool.image} size={14} className="exp-tag-logo" />
          {tool.label}
        </li>
      ))}
    </ul>
  )
}

/** "Projects" followed by the related projects; a visible case study is a link, anything else a plain name. */
export function ProjectChips({ job, labelId, className = '' }: { job: Job; labelId: string; className?: string }) {
  const { pick } = useT()
  const related = (job.projects ?? []).flatMap((value) => {
    const project = projectsBySlug.get(slugOf(value))
    return project ? [project] : []
  })
  if (related.length === 0) return null
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span id={labelId} className="t-meta mr-1 text-[11px] text-text-3">
        {pick(ui.sections.experience.projects)}
      </span>
      <ul aria-labelledby={labelId} className="m-0 flex list-none flex-wrap gap-2 p-0">
        {related.map((project) => {
          const name = project.short_title?.trim() || pick(project.title)
          // Only a case study that is on the site has a page; anything else is named, never linked.
          const linked = project.case_study && !project.hidden
          return (
            <li key={project.slug} className="flex">
              {linked ? (
                <a href={`/work/${project.slug}`} className="exp-project">
                  {name}
                  <span className="sr-only"> ({pick(ui.sections.experience.caseStudy)})</span>
                  <span aria-hidden="true" className="text-accent">
                    →
                  </span>
                </a>
              ) : (
                <span className="exp-tag">{name}</span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Position({ job, id, latest, open, onToggle }: { job: Job; id: string; latest: boolean; open: boolean; onToggle: (button: HTMLElement) => void }) {
  const { pick, real } = useT()
  const note = real(job.companyNote)
  const summary = real(job.summary)
  const points = job.points.map((p) => real(p)).filter((p): p is string => !!p)
  const period = (
    <>
      {job.current && <span className="sr-only">{pick(ui.labels.current)}: </span>}
      {pick(job.period)}
    </>
  )
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`
  const projectsId = `${id}-projects`

  return (
    <Reveal as="li" className="relative">
      <span aria-hidden="true" className={`exp-dot${latest ? ' exp-dot-latest' : ''}`} />
      <div className="glass overflow-hidden rounded-[22px]">
        <h3 className="m-0">
          <button id={buttonId} type="button" className={`exp-head${open ? ' studio studio-deep' : ''}`} aria-expanded={open} aria-controls={panelId} onClick={(e) => onToggle(e.currentTarget)}>
            <span className="min-w-0">
              <span className="exp-role">{job.role}</span>
              <span className="exp-company">
                {job.company}
                {note ? ` · ${note}` : ''}
              </span>
              <span className="exp-period exp-period-below">{period}</span>
            </span>
            <span className="flex items-center gap-4">
              <span className="exp-period exp-period-side">{period}</span>
              <span aria-hidden="true" className="exp-plus">
                <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M6 1v10M1 6h10" />
                </svg>
              </span>
            </span>
          </button>
        </h3>

        <div id={panelId} role="region" aria-labelledby={buttonId} className="exp-panel" data-open={open || undefined} inert={!open}>
          <div className="exp-clip">
            <div className="exp-body">
              <div className="min-w-0">
                {summary && <p className="m-0 text-[15px] leading-[1.65] text-on">{summary}</p>}
                {points.length > 0 && (
                  <ul className="mt-3 mb-0 flex list-disc flex-col gap-1.5 pl-[18px] text-sm leading-[1.7] text-text-2 marker:text-text-3">
                    {points.map((pt, k) => (
                      <li key={k}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex min-w-0 flex-col items-start gap-5">
                <StackChips job={job} />
                <ProjectChips job={job} labelId={projectsId} />
                <PillLink href={`/experience/${experienceSlug(job)}`} primary>
                  {pick(ui.pages.experience.viewDetails)}
                  <span className="sr-only">: {job.role}, {job.company}</span>
                </PillLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

/** Timeline accordion (DESIGN.md 7.5): one position open at a time, the latest open on load. */
export function ExperienceTimeline() {
  const listRef = useRef<HTMLOListElement>(null)
  const fillRef = useScrollProgress<HTMLDivElement>(listRef)
  const hold = useHoldInView()
  const [open, setOpen] = useState(0)
  const uid = useId()

  return (
    <ol ref={listRef} className="relative m-0 mt-14 flex list-none flex-col gap-4 p-0 pl-8 d:pl-11">
      <div aria-hidden="true" className="absolute top-[30px] bottom-[30px] d:top-[40px] d:bottom-[40px] left-[7px] w-0.5 rounded-full bg-line" />
      <div
        ref={fillRef}
        aria-hidden="true"
        className="absolute top-[30px] bottom-[30px] d:top-[40px] d:bottom-[40px] left-[7px] w-0.5 origin-top rounded-full"
        style={{ transform: 'scaleY(0)', background: 'linear-gradient(180deg, var(--grad-1), var(--grad-2), var(--grad-3))' }}
      />
      {experience.map((job, i) => (
        <Position
          key={`${job.company}-${job.role}`}
          job={job}
          id={`${uid}-${i}`}
          latest={i === 0}
          open={open === i}
          onToggle={(button) => {
            // The card above may close at the same time; the clicked header must not slide away with it
            hold(listRef.current, button.closest('li'))
            setOpen((current) => (current === i ? -1 : i))
          }}
        />
      ))}
    </ol>
  )
}

/** Home page section: header plus the timeline. /experience shows the same timeline under its own page header. */
export function Experience() {
  const { pick } = useT()
  return (
    <section id="experience" aria-labelledby="experience-title" className="container-x pt-28 d:pt-40">
      <SectionHeader id="experience-title" label={pick(ui.sections.experience.label)} title={<TwoTone title={ui.sections.experience.title} accent={ui.sections.experience.titleAccent} />} />
      <ExperienceTimeline />
    </section>
  )
}
