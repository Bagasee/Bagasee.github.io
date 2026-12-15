import { isExternal, isPlaceholder, pad2, type Project, statusChip, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { ArrowIcon } from './ui/Icons'

/** The two screens chosen for the card, or the first gallery image and the cover. */
function screensOf(p: Project) {
  const chosen = (p.card_images ?? []).filter((s) => !isPlaceholder(s))
  const all = chosen.length > 0 ? chosen : [p.gallery?.[0]?.image, p.cover].filter((s): s is string => !isPlaceholder(s))
  return [...new Set(all)].slice(0, 2)
}

/**
 * An orange glass folder with two screens sticking out; the whole card opens the case study.
 * `compact` is for four in a row; `as` keeps the heading order of the page it sits on.
 */
export function ProjectFolder({ project, number, compact = false, as: Heading = 'h4' }: { project: Project; number: number; compact?: boolean; as?: 'h2' | 'h4' }) {
  const { pick, real } = useT()
  const name = project.short_title || pick(project.title)
  const kind = real(project.kind)
  const live = usableUrl(project.links?.live)
  const status = statusChip(project.status) ?? (live ? 'live' : null)
  const stack = project.stack_main?.length ? project.stack_main : project.stack.slice(0, 4)
  const href = project.case_study ? `/work/${project.slug}` : (live ?? usableUrl(project.links?.repo))

  const body = (
    <>
      <div className={`folder ${compact ? 'folder-compact' : ''}`}>
        <div aria-hidden="true" className="folder-glow" />
        <div aria-hidden="true" className="folder-tab" />
        <div aria-hidden="true" className="folder-back" />
        {screensOf(project).map((src, i) => (
          <img key={src} src={src} alt="" width={1440} height={810} loading="lazy" decoding="async" className={`folder-shot folder-shot-${i + 1}`} />
        ))}
        <div className="folder-front">
          <div className="flex items-center justify-between font-mono">
            <span className="text-[12px] text-[var(--pane-ink)]">{pad2(number)}</span>
            {status && (
              <span className="rounded-full border border-[var(--pane-chip-edge)] bg-[var(--pane-chip)] px-2.5 py-[5px] text-[11px] text-[var(--pane-chip-ink)]">{pick(ui.sections.more.status[status])}</span>
            )}
          </div>
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <Heading className={`m-0 text-2xl leading-[1.1] font-extrabold [font-stretch:112%] ${compact ? 'd:text-[19px]' : ''}`}>{name}</Heading>
              {kind && <p className="m-0 mt-1.5 text-[13px] text-[var(--pane-ink-2)]">{kind}</p>}
            </div>
            {href && (
              <span aria-hidden="true" className="folder-arrow">
                <ArrowIcon size={16} />
              </span>
            )}
          </div>
        </div>
      </div>
      <p className="m-0 mt-[22px] line-clamp-3 text-sm leading-[1.65] text-text-2">{pick(project.summary)}</p>
      {stack.length > 0 && <p className="m-0 mt-2.5 font-mono text-[12px] leading-[normal] text-text-3">{stack.join(' · ')}</p>}
    </>
  )

  if (!href) return <div className="folder-card">{body}</div>
  return (
    <a
      href={href}
      aria-label={[name, kind, project.case_study ? pick(ui.work.readCase) : pick(ui.buttons.visitSite)].filter(Boolean).join('. ')}
      {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="folder-card"
    >
      {body}
    </a>
  )
}
