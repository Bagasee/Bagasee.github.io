import { pad2, type Project, projects, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { PageHeader } from '../components/ui/PageHeader'
import { Reveal } from '../components/ui/Reveal'
import { SmartLink } from '../components/ui/SmartLink'
import { StatusChip } from '../components/ui/StatusChip'

/** One row: number, name (links to the case study when there is one), sentence, stack. */
function Row({ project, index }: { project: Project; index: number }) {
  const { pick } = useT()
  const caseHref = project.case_study ? `/work/${project.slug}` : null
  const outside = usableUrl(project.links?.live) ?? usableUrl(project.links?.repo)
  const name = project.short_title || pick(project.title)
  return (
    <li className="row rounded-lg border-b border-line">
      <div className="shift grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 px-3 py-5 d:grid-cols-[2.5rem_minmax(0,3fr)_minmax(0,5fr)_minmax(0,3fr)] d:items-baseline d:gap-x-6">
        <span className="t-meta text-text-3">{pad2(index + 1)}</span>
        <span className="font-semibold">
          {caseHref ? (
            <a href={caseHref} className="hit">
              <span className="nav-link text-on">{name}</span>
            </a>
          ) : outside ? (
            <SmartLink href={outside} className="hit">
              <span className="nav-link text-on">{name}</span>
            </SmartLink>
          ) : (
            name
          )}
          <StatusChip status={project.status} className="mt-2 flex w-fit" />
        </span>
        <span className="col-start-2 d:col-start-auto">
          <span className="t-body block text-text-2">{pick(project.summary)}</span>
          {caseHref && (
            <a href={caseHref} className="hit text-sm">
              <span className="nav-link font-semibold text-on">{pick(ui.work.readCase)}</span>
            </a>
          )}
        </span>
        <span className="t-meta col-start-2 text-text-3 d:col-start-auto">{project.stack.join(' · ')}</span>
      </div>
    </li>
  )
}

/** Every visible project in one list, in CMS order. */
export function WorkIndex() {
  const { pick } = useT()
  return (
    <main id="main" className="container-x">
      <PageHeader label={pick(ui.work.label)} title={pick(ui.work.title)} intro={pick(ui.work.intro)} />

      <Reveal as="section" className="mt-20">
        <ol aria-label={pick(ui.work.title)} className="m-0 list-none border-t border-line p-0">
          {projects.map((p, i) => (
            <Row key={p.slug} project={p} index={i} />
          ))}
        </ol>
      </Reveal>
    </main>
  )
}
