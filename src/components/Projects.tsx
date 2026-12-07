import { Fragment, createRef, useMemo, useRef } from 'react'
import { featuredProjects, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './ui/Reveal'

const STICKY_BASE = 96
const STICKY_STEP = 16

export function Projects() {
  const { pick } = useT()
  const markers = useMemo(() => featuredProjects.map(() => createRef<HTMLDivElement>()), [])
  const fallback = useRef<HTMLDivElement>(null)

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative border-t border-ol"
      style={{ background: 'radial-gradient(ellipse 70% 40% at 50% 0%, color-mix(in srgb, var(--tan) 12%, transparent), transparent 70%), var(--lo)' }}
    >
      <div className="container-x pt-16 pb-6 md:pt-28 md:pb-2">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <div className="eyebrow">{pick(ui.sections.work.eyebrow)}</div>
            <h2 id="work-title" className="h2 mt-3.5">
              {pick(ui.sections.work.title)}
            </h2>
          </div>
          <p className="m-0 max-w-[380px] text-[15px] leading-6 text-var">{pick(ui.sections.work.description)}</p>
        </Reveal>

        <div ref={fallback} className="flex flex-col">
          {featuredProjects.map((project, i) => {
            const next = i + 1 < featuredProjects.length ? markers[i + 1] : null
            return (
              <Fragment key={project.slug}>
                <div ref={markers[i]} aria-hidden className="h-0" />
                <ProjectCard
                  project={project}
                  index={i}
                  stickyTop={STICKY_BASE + i * STICKY_STEP}
                  nextMarker={next}
                  nextStickyTop={STICKY_BASE + (i + 1) * STICKY_STEP}
                  fallbackMarker={fallback}
                />
              </Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}
