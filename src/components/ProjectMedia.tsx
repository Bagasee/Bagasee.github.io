import { type Project, ui } from '../lib/content'
import { useT } from '../lib/i18n'

/** An honest placeholder naming what belongs there (DESIGN.md v2 7.3). */
function Screen({ project }: { project: Project }) {
  const { fmt, pick } = useT()
  return (
    <div className="shot-placeholder t-meta flex h-full w-full items-end p-6">
      {fmt(ui.labels.screenshotPending, { title: pick(project.title) })}
    </div>
  )
}

/** Real architecture of the merge engine: sources, then the engine, then the target. */
function MergeDiagram({ project }: { project: Project }) {
  const { fmt } = useT()
  const panel = project.panel
  const sources = panel?.sources ?? []
  if (!panel || sources.length === 0 || !panel.via || !panel.target) return <Screen project={project} />
  const n = sources.length
  const box = 'rounded-lg border border-line bg-bg px-3 py-3 text-center'
  return (
    <figure className="shot-placeholder m-0 flex h-full w-full items-center justify-center p-6">
      <figcaption className="sr-only">{fmt(ui.labels.diagram, { sources: sources.join(', '), via: panel.via, target: panel.target })}</figcaption>
      <div aria-hidden="true" className="t-meta flex w-full max-w-[420px] flex-col text-on">
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {sources.map((s) => (
            <div key={s} className={box}>
              {s}
            </div>
          ))}
        </div>
        <svg className="block h-10 w-full" viewBox="0 0 100 40" preserveAspectRatio="none">
          {sources.map((_, i) => (
            <path key={i} className="wire" d={`M${((i + 0.5) / n) * 100} 0 V16 H50 V40`} />
          ))}
        </svg>
        <div className={`mx-auto w-2/3 ${box}`}>{panel.via}</div>
        <svg className="block h-8 w-full" viewBox="0 0 100 32" preserveAspectRatio="none">
          <path className="wire" d="M50 0 V32" />
        </svg>
        <div className={`mx-auto flex w-2/3 items-center justify-center gap-3 ${box}`}>
          <span className="h-0.5 w-4 bg-accent" />
          {panel.target}
        </div>
      </div>
    </figure>
  )
}

/** What fills the browser frame of a project that has no screenshots: its diagram, or the placeholder. */
export function ProjectFallback({ project }: { project: Project }) {
  return project.panel?.type === 'diagram' ? <MergeDiagram project={project} /> : <Screen project={project} />
}
