import { pad2, type Project, projects, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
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

export function WorkIndex() {
  const { pick } = useT()
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)
  return (
    <main id="main" className="container-x">
      <p className="wd sec-label mt-16 mb-0 d:mt-[72px]">{pick(ui.work.label)}</p>
      <h1 className="wd t-case mt-3.5 mb-0" style={{ animationDelay: '0.05s' }}>
        {pick(ui.work.title)}
      </h1>
      <p className="wd t-body-lg mt-6 mb-0 max-w-[620px] text-text-2" style={{ animationDelay: '0.15s' }}>
        {pick(ui.work.intro)}
      </p>

      {[
        { id: 'featured', title: pick(ui.work.featured), list: featured, start: 0 },
        { id: 'others', title: pick(ui.work.others), list: others, start: featured.length },
      ]
        .filter((g) => g.list.length > 0)
        .map((g) => (
          <Reveal as="section" key={g.id} className="mt-20">
            <h2 id={`work-${g.id}`} className="t-h3 m-0">
              {g.title}
            </h2>
            <ol aria-labelledby={`work-${g.id}`} className="m-0 mt-6 list-none border-t border-line p-0">
              {g.list.map((p, i) => (
                <Row key={p.slug} project={p} index={g.start + i} />
              ))}
            </ol>
          </Reveal>
        ))}
    </main>
  )
}
