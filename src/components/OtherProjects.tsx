import { isExternal, isPlaceholder, otherProjects, pad2, type Project, statusChip, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { ArrowIcon } from './ui/Icons'
import { Reveal } from './ui/Reveal'

/** The two screens chosen for the card, or the first gallery image and the cover. */
function screensOf(p: Project) {
  const chosen = (p.card_images ?? []).filter((s) => !isPlaceholder(s))
  const all = chosen.length > 0 ? chosen : [p.gallery?.[0]?.image, p.cover].filter((s): s is string => !isPlaceholder(s))
  return [...new Set(all)].slice(0, 2)
}

/** An orange glass folder with two screens sticking out; the whole card opens the case study. */
function Folder({ project, number }: { project: Project; number: number }) {
  const { pick, real } = useT()
  const name = project.short_title || pick(project.title)
  const kind = real(project.kind)
  const status = statusChip(project.status)
  const stack = project.stack_main?.length ? project.stack_main : project.stack.slice(0, 4)
  const href = project.case_study ? `/work/${project.slug}` : (usableUrl(project.links?.live) ?? usableUrl(project.links?.repo))

  const body = (
    <>
      <div className="folder">
        <div aria-hidden="true" className="folder-glow" />
        <div aria-hidden="true" className="folder-tab" />
        <div aria-hidden="true" className="folder-back" />
        {screensOf(project).map((src, i) => (
          <img key={src} src={src} alt="" width={1440} height={810} loading="lazy" decoding="async" className={`folder-shot folder-shot-${i + 1}`} />
        ))}
        <div className="folder-front">
          <div className="flex items-center justify-between font-mono">
            <span className="text-[12px] text-white/90">{pad2(number)}</span>
            {status && (
              <span className="rounded-full border border-white/18 bg-[rgba(26,10,4,.45)] px-2.5 py-[5px] text-[11px]">{pick(ui.sections.more.status[status])}</span>
            )}
          </div>
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h4 className="m-0 text-2xl leading-[1.1] font-extrabold [font-stretch:112%]">{name}</h4>
              {kind && <p className="m-0 mt-1.5 text-[13px] text-white/88">{kind}</p>}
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

/** Visible projects that are not featured, numbered on from the selected ones. */
export function OtherProjects({ startIndex }: { startIndex: number }) {
  const { pick, fmt } = useT()
  if (otherProjects.length === 0) return null
  return (
    <div className="relative mt-28 d:mt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[40%] left-1/2 -z-10 h-[800px] w-[1200px] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent-2)_calc(16%*var(--orb)),transparent),transparent)]"
      />
      <Reveal className="flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
        <h3 id="other-title" className="t-more m-0 text-strong">
          {pick(ui.sections.more.title)} <span className="text-accent">{pick(ui.sections.more.titleAccent)}</span>
        </h3>
        <p className="m-0 font-mono text-[12px] leading-[normal] text-text-3">{fmt(ui.sections.more.note, { n: otherProjects.length })}</p>
      </Reveal>
      <ol aria-labelledby="other-title" className="m-0 mt-12 grid list-none grid-cols-1 gap-x-10 gap-y-16 p-0 min-[641px]:grid-cols-2 min-[981px]:mt-16 min-[981px]:grid-cols-3">
        {otherProjects.map((p, i) => (
          <Reveal as="li" key={p.slug} className="rv-glass">
            <Folder project={p} number={startIndex + i + 1} />
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
