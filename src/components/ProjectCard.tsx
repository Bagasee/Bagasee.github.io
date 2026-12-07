import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import type { RefObject } from 'react'
import { accentOf, caseStudyHref, type Project, ui, usableUrl } from '../lib/content'
import { useIsDesktop } from '../lib/hooks'
import { useT } from '../lib/i18n'
import { ProjectPanel } from './ProjectPanel'
import { SmartLink } from './ui/SmartLink'

interface ProjectCardProps {
  project: Project
  index: number
  /** Sticky offset from the top of the viewport, in px. */
  stickyTop: number
  /** Marker placed just before the NEXT card; when it reaches its sticky spot, this card is covered. */
  nextMarker: RefObject<HTMLDivElement | null> | null
  nextStickyTop: number
  fallbackMarker: RefObject<HTMLDivElement | null>
}

export function ProjectCard({ project, index, stickyTop, nextMarker, nextStickyTop, fallbackMarker }: ProjectCardProps) {
  const { pick } = useT()
  const isDesktop = useIsDesktop()
  const reduce = useReducedMotion()
  const color = accentOf(project.accent)

  const { scrollYProgress } = useScroll({
    target: nextMarker ?? fallbackMarker,
    offset: ['start 60%', `start ${nextStickyTop}px`],
  })
  const stackActive = isDesktop && !reduce && nextMarker !== null
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96])
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.55])

  const demo = usableUrl(project.demoUrl)
  const repo = usableUrl(project.repoUrl)
  const number = String(index + 1).padStart(2, '0')
  const role = pick(project.role)

  return (
    <motion.article
      aria-labelledby={`project-${project.slug}`}
      className="feature-card relative mb-6 grid grid-cols-1 items-center gap-8 rounded-[22px] p-6 md:sticky md:mb-10 md:grid-cols-12 md:p-9"
      style={{
        ['--pc' as string]: color,
        top: isDesktop ? stickyTop : undefined,
        scale: stackActive ? scale : 1,
        transformOrigin: 'center top',
      }}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
    >
      <div className="flex flex-col gap-4 md:col-span-7">
        <div className="mono text-xs text-ol2 uppercase">
          <span style={{ color }}>{number}</span>
          {project.context ? ` · ${project.context}` : ''}
        </div>
        <h3 id={`project-${project.slug}`} className="m-0 font-display text-2xl leading-[30px] font-semibold tracking-[-0.5px] md:text-[30px] md:leading-9">
          {project.title}
        </h3>
        <p className="m-0 text-base leading-[26px] text-var">{pick(project.summary)}</p>
        {role && (
          <div className="text-sm leading-[22px]">
            <span className="text-ol2">{pick(ui.labels.role)}</span> {role}
          </div>
        )}
        <ul className="mono m-0 flex list-none flex-wrap gap-2 p-0 text-xs">
          {project.tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-1 flex flex-wrap gap-5 text-sm font-semibold">
          <a href={caseStudyHref(project)} className="lnk inline-flex items-center gap-1.5" style={{ color }}>
            {pick(ui.buttons.caseStudy)}
            <ArrowRight size={15} strokeWidth={2} aria-hidden />
          </a>
          {demo && (
            <SmartLink href={demo} className="lnk inline-flex items-center gap-1.5 text-var">
              {pick(ui.buttons.visitSite)}
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden />
            </SmartLink>
          )}
          {repo && (
            <SmartLink href={repo} className="lnk inline-flex items-center gap-1.5 text-var">
              {pick(ui.buttons.source)}
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden />
            </SmartLink>
          )}
        </div>
      </div>

      <div className="md:col-span-5">
        <ProjectPanel project={project} />
      </div>

      {stackActive && <DimOverlay opacity={dim} />}
    </motion.article>
  )
}

function DimOverlay({ opacity }: { opacity: MotionValue<number> }) {
  return (
    <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[22px] bg-lo" style={{ opacity }} />
  )
}
