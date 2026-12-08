import type { ReactNode } from 'react'
import { featuredProjects, pad2, type Project, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { OtherProjects } from './OtherProjects'
import { BrowserFrame, MergeDiagram, PhoneFrame } from './ProjectMedia'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'
import { SmartLink } from './ui/SmartLink'

/** `01 · TOM Dealers Group · Web + CRM` */
function Kicker({ index, project }: { index: number; project: Project }) {
  return (
    <div className="t-meta text-text-3">
      <span className="text-accent">{pad2(index + 1)}</span>
      {project.context ? ` · ${project.context}` : ''}
    </div>
  )
}

function Stack({ tech }: { tech: string[] }) {
  if (tech.length === 0) return null
  return <span className="t-meta text-text-3">{tech.join(' · ')}</span>
}

function Links({ project }: { project: Project }) {
  const { pick } = useT()
  const demo = usableUrl(project.demoUrl)
  const repo = usableUrl(project.repoUrl)
  if (!demo && !repo) return null
  return (
    <div className="t-ui mt-6 flex flex-wrap gap-x-6 gap-y-3">
      {demo && (
        <SmartLink href={demo} className="text-link">
          {pick(ui.buttons.visitSite)}
        </SmartLink>
      )}
      {repo && (
        <SmartLink href={repo} className="text-link">
          {pick(ui.buttons.source)}
        </SmartLink>
      )}
    </div>
  )
}

/** Role / Stack / Status as a definition list; empty or placeholder rows are left out. */
function FactList({ project }: { project: Project }) {
  const { pick, real } = useT()
  const rows: { label: string; value: ReactNode }[] = []
  const role = real(project.role)
  const status = real(project.status)
  if (role) rows.push({ label: pick(ui.labels.role), value: <span className="t-ui font-normal">{role}</span> })
  if (project.tech.length) rows.push({ label: pick(ui.labels.stack), value: <Stack tech={project.tech} /> })
  if (status) rows.push({ label: pick(ui.labels.status), value: <span className="t-ui font-normal">{status}</span> })
  if (rows.length === 0) return null
  return (
    <dl className="m-0">
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-line py-3 first:border-t-0 first:pt-0">
          <dt className="t-meta text-text-3">{r.label}</dt>
          <dd className="m-0 text-text-2">{r.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** 1. Flagship: full-width lifted browser frame, then title + summary beside the facts. */
function Flagship({ project, index }: { project: Project; index: number }) {
  const { pick } = useT()
  return (
    <article aria-labelledby={`p-${project.slug}`}>
      <Reveal>
        <Kicker index={index} project={project} />
      </Reveal>
      <Reveal variant="lift" className="mt-5">
        <BrowserFrame project={project} ratio="16 / 9" className="frame-lifted" />
      </Reveal>
      <Reveal className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 id={`p-${project.slug}`} className="t-h3 m-0">
            {project.title}
          </h3>
          <p className="t-body measure mt-4 mb-0 text-text-2">{pick(project.summary)}</p>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <FactList project={project} />
          <Links project={project} />
        </div>
      </Reveal>
    </article>
  )
}

/** 2. Text left, real architecture diagram right. */
function DiagramProject({ project, index }: { project: Project; index: number }) {
  const { pick } = useT()
  return (
    <Reveal as="article" className="grid grid-cols-1 items-center gap-x-6 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Kicker index={index} project={project} />
        <h3 id={`p-${project.slug}`} className="t-h3 mt-4 mb-0">
          {project.title}
        </h3>
        <p className="t-body mt-4 mb-6 text-text-2">{pick(project.summary)}</p>
        <FactList project={project} />
        <Links project={project} />
      </div>
      <div className="lg:col-span-7">
        <MergeDiagram project={project} />
      </div>
    </Reveal>
  )
}

/** 3. Smaller side-by-side pieces: media, title, one sentence, stack. */
function CompactProject({ project, index }: { project: Project; index: number }) {
  const { pick, real } = useT()
  const isPhone = project.panel?.type === 'phone'
  const role = real(project.role)
  return (
    <Reveal as="article" className="flex flex-col">
      <div className="flex h-[360px] sm:h-[320px] lg:h-[400px]">
        {isPhone ? (
          <PhoneFrame project={project} className="h-full" />
        ) : (
          <BrowserFrame project={project} ratio="auto" className="flex h-full w-full flex-col [&>div:last-child]:flex-1" />
        )}
      </div>
      <div className="mt-6">
        <Kicker index={index} project={project} />
        <h3 id={`p-${project.slug}`} className="t-h3 mt-3 mb-0">
          {project.title}
        </h3>
        <p className="t-body mt-3 mb-3 text-text-2">{pick(project.summary)}</p>
        {role && (
          <p className="t-ui mt-0 mb-2 font-normal text-text-2">
            <span className="t-meta text-text-3">{pick(ui.labels.role)}</span> {role}
          </p>
        )}
        <Stack tech={project.tech} />
        <Links project={project} />
      </div>
    </Reveal>
  )
}

export function Projects() {
  const { pick } = useT()
  const [flagship, second, ...rest] = featuredProjects

  return (
    <section id="work" aria-labelledby="work-title" className="container-x pt-[72px] lg:pt-[144px]">
      <Reveal>
        <SectionTitle id="work-title" num="01">
          {pick(ui.sections.work.title)}
        </SectionTitle>
      </Reveal>

      <div className="mt-12 flex flex-col gap-12 lg:gap-24">
        {flagship && <Flagship project={flagship} index={0} />}
        {second && (second.panel?.type === 'diagram' ? <DiagramProject project={second} index={1} /> : <CompactProject project={second} index={1} />)}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2">
            {rest.map((p, i) => (
              <CompactProject key={p.slug} project={p} index={i + 2} />
            ))}
          </div>
        )}
      </div>

      <OtherProjects startIndex={featuredProjects.length} />
    </section>
  )
}
