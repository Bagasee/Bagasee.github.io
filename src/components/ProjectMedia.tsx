import { hostOf, isPlaceholder, type Project, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'

interface FrameProps {
  project: Project
  /** Aspect ratio of the screen area below the browser bar. */
  ratio?: string
  /** Above-the-fold media loads eagerly; everything else is lazy. */
  eager?: boolean
  className?: string
}

/** The screenshot, or an honest plain placeholder naming what belongs there (DESIGN.md 8.3). */
function Screen({ project, className = '', eager = false, w, h }: { project: Project; className?: string; eager?: boolean; w: number; h: number }) {
  const { fmt } = useT()
  const image = isPlaceholder(project.image) ? null : project.image
  if (image) {
    return (
      <img
        src={image}
        alt={fmt(ui.labels.screenshot, { title: project.title })}
        width={w}
        height={h}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`block h-full w-full object-cover object-top ${className}`}
      />
    )
  }
  return (
    <div className={`placeholder-shot t-meta h-full w-full ${className}`}>
      {fmt(ui.labels.screenshotPending, { title: project.title })}
    </div>
  )
}

/** Browser frame: plain bar with the real domain (only when a real URL exists). No traffic-light dots. */
export function BrowserFrame({ project, ratio = '16 / 10', eager, className = '' }: FrameProps) {
  const domain = hostOf(usableUrl(project.demoUrl))
  return (
    <div className={`frame-browser ${className}`}>
      <div className="bar t-meta" aria-hidden={domain ? undefined : true}>
        {domain}
      </div>
      <div style={{ aspectRatio: ratio }}>
        <Screen project={project} eager={eager} w={1600} h={1000} />
      </div>
    </div>
  )
}

/** Phone frame for the Android app, 9:19.5. */
export function PhoneFrame({ project, className = '' }: FrameProps) {
  return (
    <div className={`frame-phone ${className}`}>
      <Screen project={project} w={720} h={1560} />
    </div>
  )
}

/** Real architecture of the merge engine: sources -> engine -> target (DESIGN.md 8.4). */
export function MergeDiagram({ project }: { project: Project }) {
  const { fmt } = useT()
  const panel = project.panel
  const sources = panel?.sources ?? []
  if (!panel || sources.length === 0 || !panel.via || !panel.target) return null
  const n = sources.length

  return (
    <figure className="frame-browser m-0 p-6 sm:p-10">
      <figcaption className="sr-only">
        {fmt(ui.labels.diagram, { sources: sources.join(', '), via: panel.via, target: panel.target })}
      </figcaption>
      <div aria-hidden="true" className="t-meta mx-auto flex max-w-[480px] flex-col items-stretch text-text">
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {sources.map((s) => (
            <div key={s} className="rounded-md border border-line-strong bg-surface-2 px-3 py-3 text-center">
              {s}
            </div>
          ))}
        </div>
        {/* connectors from each source down to the engine */}
        <svg className="block h-12 w-full" viewBox="0 0 100 48" preserveAspectRatio="none">
          {sources.map((_, i) => {
            const x = ((i + 0.5) / n) * 100
            return <path key={i} className="wire" d={`M${x} 0 V20 H50 V48`} />
          })}
        </svg>
        <div className="mx-auto w-2/3 rounded-md border border-line-strong bg-surface-2 px-3 py-3 text-center">{panel.via}</div>
        <svg className="block h-10 w-full" viewBox="0 0 100 40" preserveAspectRatio="none">
          <path className="wire" d="M50 0 V40" />
        </svg>
        <div className="mx-auto flex w-2/3 items-center justify-center gap-3 rounded-md border border-line-strong bg-surface-2 px-3 py-3">
          <span className="tick" />
          {panel.target}
        </div>
      </div>
    </figure>
  )
}
