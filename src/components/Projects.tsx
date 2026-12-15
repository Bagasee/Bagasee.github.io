import { useState } from 'react'
import { featuredProjects, pad2, type Project, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { OtherProjects } from './OtherProjects'
import { PreviewFrame } from './ProjectMedia'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'
import { SmartLink } from './ui/SmartLink'

/** The list shows the first four technologies; the full stack is on the case study page. */
const stackLine = (stack: string[]) => (stack.length > 4 ? `${stack.slice(0, 4).join(" · ")} · +${stack.length - 4}` : stack.join(" · "))

function Links({ project }: { project: Project }) {
  const { pick } = useT()
  const demo = usableUrl(project.links?.live)
  const repo = usableUrl(project.links?.repo)
  const caseStudy = project.case_study ? `/work/${project.slug}` : null
  if (!demo && !repo && !caseStudy) return null
  return (
    <div className="mt-4 flex flex-wrap gap-x-6 text-sm">
      {caseStudy && (
        <a href={caseStudy} className="hit">
          <span className="nav-link font-semibold text-on">{pick(ui.work.readCase)}</span>
        </a>
      )}
      {demo && (
        <SmartLink href={demo} className="hit">
          <span className="nav-link text-on">{pick(ui.buttons.visitSite)}</span>
        </SmartLink>
      )}
      {repo && (
        <SmartLink href={repo} className="hit">
          <span className="nav-link text-on">{pick(ui.buttons.source)}</span>
        </SmartLink>
      )}
    </div>
  )
}

/** Title, description and role (accent) under the preview. Placeholder roles stay hidden. */
function Details({ project, as: H = 'h3' }: { project: Project; as?: 'h3' | 'p' }) {
  const { pick, real } = useT()
  const role = real(project.role)
  return (
    <div className="mt-5 px-1">
      <H className="t-h3 m-0">{pick(project.title)}</H>
      <p className="t-body mt-2.5 mb-0 max-w-[60ch] text-text-2">{pick(project.summary)}</p>
      {role && <p className="t-meta mt-3 mb-0 text-accent">{role}</p>}
      <Links project={project} />
    </div>
  )
}

/** Desktop: list on the left, sticky preview on the right that follows the selection. */
function Interactive() {
  const { pick } = useT()
  const [active, setActive] = useState(0)
  const project = featuredProjects[active]
  return (
    <div className="mt-14 hidden grid-cols-[5fr_7fr] gap-14 d:grid">
      <Reveal>
        <ul aria-label={pick(ui.sections.work.listLabel)} className="m-0 list-none border-t border-line p-0">
          {featuredProjects.map((p, i) => (
            <li key={p.slug} className="border-b border-line">
              <button
                type="button"
                aria-pressed={active === i}
                aria-controls="work-preview"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="row flex w-full items-center gap-5 rounded-lg bg-transparent px-3 py-6 text-left text-inherit"
              >
                <span className={`t-meta shift ${active === i ? 'text-accent' : 'text-text-3'}`}>{pad2(i + 1)}</span>
                <span className="shift min-w-0 flex-1">
                  <span className={`t-h4 block ${active === i ? 'text-on' : 'text-text-2'}`}>{p.short_title || pick(p.title)}</span>
                  {p.stack.length > 0 && <span className="t-meta-sm mt-1.5 block text-text-3">{stackLine(p.stack)}</span>}
                </span>
                <span aria-hidden="true" className="row-tick shrink-0" />
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
      <div id="work-preview" aria-live="polite" className="sticky top-[110px] self-start">
        {project && (
          <div key={project.slug} className="swap">
            <PreviewFrame project={project} />
            <Details project={project} />
          </div>
        )}
      </div>
    </div>
  )
}

/** A single featured project: preview and details side by side on desktop, stacked on mobile. */
function Single({ project }: { project: Project }) {
  return (
    <Reveal as="div" className="mt-10 grid grid-cols-1 d:mt-14 d:grid-cols-[7fr_5fr] d:items-center d:gap-14">
      <PreviewFrame project={project} />
      <div>
        {project.stack.length > 0 && (
          <p className="t-meta m-0 mt-5 px-1 text-text-3 d:mt-0">
            <span className="text-accent">01</span> · {stackLine(project.stack)}
          </p>
        )}
        <Details project={project} />
      </div>
    </Reveal>
  )
}

/** Mobile: one stacked card per project, each with its own preview. */
function Stacked() {
  return (
    <ol className="m-0 mt-10 flex list-none flex-col gap-12 p-0 d:hidden">
      {featuredProjects.map((p, i) => (
        <Reveal as="li" key={p.slug}>
          <p className="t-meta m-0 mb-3 text-text-3">
            <span className="text-accent">{pad2(i + 1)}</span>
            {p.stack.length > 0 && ` · ${stackLine(p.stack)}`}
          </p>
          <PreviewFrame project={p} />
          <Details project={p} />
        </Reveal>
      ))}
    </ol>
  )
}

export function Projects() {
  const { pick } = useT()
  const single = featuredProjects.length === 1 ? featuredProjects[0] : null
  return (
    <section id="work" aria-labelledby="work-title" className="container-x pt-28 d:pt-40">
      <SectionHeader
        id="work-title"
        label={pick(ui.sections.work.label)}
        title={pick(ui.sections.work.title)}
        aside={single ? undefined : <span className="hidden d:inline">{pick(ui.sections.work.hint)}</span>}
      />
      {single ? (
        <Single project={single} />
      ) : (
        <>
          <Interactive />
          <Stacked />
        </>
      )}
      <OtherProjects startIndex={featuredProjects.length} />
    </section>
  )
}
