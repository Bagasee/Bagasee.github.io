import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { featuredProjects, hostOf, isPlaceholder, pad2, type Project, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { preloadImage } from '../lib/preload-image'
import { OtherProjects } from './OtherProjects'
import { ProjectFallback } from './ProjectMedia'
import { BrowserBar } from './ui/BrowserBar'
import { Crossfade } from './ui/Crossfade'
import { ArrowIcon } from './ui/Icons'
import { PillLink } from './ui/PillLink'
import { Reveal } from './ui/Reveal'

const nameOf = (p: Project, pick: ReturnType<typeof useT>['pick']) => p.short_title || pick(p.title)

/** The cover, then the gallery, each image once. */
function shotsOf(p: Project) {
  const all = [{ image: p.cover ?? '', name: p.cover_name, caption: p.cover_caption }, ...(p.gallery ?? [])]
  return all.filter((s, i) => !isPlaceholder(s.image) && all.findIndex((o) => o.image === s.image) === i)
}

/** The screens on stage when a project opens: its cover and the two beside it. */
function preloadProject(p: Project) {
  const shots = shotsOf(p)
  new Set([shots[0], shots[1], shots[shots.length - 1]]).forEach((s) => s && void preloadImage(s.image))
}

/** One glass bar of project names. Arrow keys, Home and End move between them; phones swipe it sideways. */
function Tabs({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const { pick } = useT()
  const bar = useRef<HTMLDivElement>(null)

  const select = (i: number, focus = false) => {
    onSelect(i)
    const tab = bar.current?.children[i] as HTMLElement | undefined
    if (!bar.current || !tab) return
    if (focus) tab.focus({ preventScroll: true })
    bar.current.scrollTo({ left: tab.offsetLeft - (bar.current.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const n = featuredProjects.length
    const to = { ArrowRight: (active + 1) % n, ArrowLeft: (active - 1 + n) % n, Home: 0, End: n - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    select(to, true)
  }

  return (
    <div className="glass mt-9 d:mt-5 w-fit max-w-full overflow-hidden rounded-2xl">
      <div
        ref={bar}
        role="tablist"
        aria-label={pick(ui.sections.work.listLabel)}
        onKeyDown={onKeyDown}
        className="work-tabs relative flex gap-1 overflow-x-auto p-1.5"
      >
        {featuredProjects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            role="tab"
            id={`work-tab-${p.slug}`}
            aria-selected={active === i}
            aria-controls="work-panel"
            tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            onPointerEnter={() => preloadProject(p)}
            onFocus={() => preloadProject(p)}
            className="work-tab d:min-h-[38px]"
          >
            {nameOf(p, pick)}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Studio panel with a browser frame. The arrows and dots step through this project's own screens. */
function Stage({ project }: { project: Project }) {
  const { pick, real, fmt } = useT()
  // Remembered together with the project: another project starts again at its first screen
  const [view, setView] = useState({ slug: project.slug, at: 0 })
  const at = view.slug === project.slug ? view.at : 0
  const setAt = (next: number) => setView({ slug: project.slug, at: next })
  const stage = useRef<HTMLDivElement>(null)
  const shots = shotsOf(project)
  const n = shots.length
  const many = n > 1
  const address = hostOf(usableUrl(project.links?.live)) ?? real(project.context)
  const label = (i: number) => real(shots[i]?.name) ?? fmt(ui.work.imageCount, { n: i + 1, total: n })
  const step = (d: number) => setAt((at + d + n) % n)
  const prev = shots[(at - 1 + n) % n]?.image
  const next = shots[(at + 1) % n]?.image

  const i = featuredProjects.indexOf(project)
  const coverBefore = featuredProjects[i - 1]?.cover
  const coverAfter = featuredProjects[i + 1]?.cover

  // The screens beside this one and the covers of the projects beside it are ready before they are asked for
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        for (const src of [prev, next, coverBefore, coverAfter]) if (src && !isPlaceholder(src)) void preloadImage(src)
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [prev, next, coverBefore, coverAfter])

  return (
    <div
      ref={stage}
      role="group"
      aria-label={fmt(ui.sections.work.screens, { title: nameOf(project, pick) })}
      className="work-stage studio mt-6 px-4 pt-7 pb-4 d:mt-3.5 d:px-0 d:pt-6 d:pb-3"
    >
      {/* The previous and next screens, blurred behind the frame, fill the sides on desktop */}
      {many &&
        ([
          ['prev', prev],
          ['next', next],
        ] as const).map(([side, src]) => (
          <div key={side} aria-hidden="true" className={`work-side work-side-${side}`}>
            <Crossfade src={src ?? ''} alt="" />
          </div>
        ))}
      <div className="work-browser">
        <BrowserBar address={address} />
        <div className="relative aspect-video">
          {shots[at] ? (
            <Crossfade src={shots[at].image} alt={real(shots[at].caption) ?? fmt(ui.labels.screenshot, { title: pick(project.title) })} />
          ) : (
            <ProjectFallback project={project} />
          )}
        </div>
      </div>

      {n > 0 && (
        <div className="mt-5 flex min-h-11 items-center justify-between gap-3 d:mt-3 d:min-h-7 d:justify-center">
          {many && (
            <button type="button" onClick={() => step(-1)} aria-label={pick(ui.sections.work.prev)} className="work-arrow work-arrow-prev">
              <ArrowIcon size={18} className="rotate-180" />
            </button>
          )}
          <div className="flex min-w-0 flex-1 flex-col items-center d:flex-none d:flex-row d:gap-2.5">
            {many && (
              <div className="flex">
                {shots.map((s, i) => (
                  <button key={s.image} type="button" onClick={() => setAt(i)} aria-label={label(i)} aria-current={i === at ? 'true' : undefined} className="work-dot" />
                ))}
              </div>
            )}
            <p aria-live="polite" className="m-0 text-center font-mono text-xs text-on">
              {real(shots[at]?.name) && `${real(shots[at]?.name)} · `}
              {at + 1} / {n}
            </p>
          </div>
          {many && (
            <button type="button" onClick={() => step(1)} aria-label={pick(ui.sections.work.next)} className="work-arrow work-arrow-next">
              <ArrowIcon size={18} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function Info({ project, index }: { project: Project; index: number }) {
  const { pick, real } = useT()
  const live = usableUrl(project.links?.live)
  const repo = usableUrl(project.links?.repo)
  const main = project.stack_main?.length ? project.stack_main : project.stack.slice(0, 5)
  const rows = [
    { label: pick(ui.work.info.role), value: real(project.role) },
    { label: pick(ui.work.info.stack), value: main.join(' · ') },
    { label: pick(ui.sections.work.site), value: hostOf(live) },
  ].filter((r) => r.value)

  return (
    <div className="swap mt-9 grid grid-cols-1 gap-9 d:mt-11 d:grid-cols-[minmax(0,1fr)_43.1%] d:gap-16">
      <div>
        <h3 className="m-0 max-w-[560px] text-[clamp(26px,2.25vw,32px)] leading-[1.14] font-extrabold tracking-[-0.025em] text-strong [font-stretch:125%]">{pick(project.title)}</h3>
        <p className="mt-5 mb-0 max-w-[560px] text-base leading-[1.7] text-text-2">{pick(project.summary)}</p>
      </div>
      <div>
        <div className="flex items-center gap-3.5">
          <p className="m-0 font-mono text-[13px] text-text-3">
            <span className="text-strong">{pad2(index + 1)}</span> / {pad2(featuredProjects.length)}
          </p>
          <div aria-hidden="true" className="flex flex-1 gap-1">
            {featuredProjects.map((p, i) => (
              <span key={p.slug} className={`h-[3px] flex-1 rounded-full ${i === index ? 'bg-accent' : 'bg-[color-mix(in_srgb,var(--on)_16%,transparent)]'}`} />
            ))}
          </div>
        </div>
        <dl className="m-0 mt-5 flex flex-col gap-3">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-[80px_minmax(0,1fr)] items-baseline">
              <dt className="font-mono text-xs text-text-3">{r.label}</dt>
              <dd className="m-0 text-[14.5px] leading-6 text-on [overflow-wrap:anywhere]">{r.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.case_study && (
            <PillLink href={`/work/${project.slug}`} primary>
              {pick(ui.work.readCase)}
            </PillLink>
          )}
          {live && <PillLink href={live}>{pick(ui.buttons.visitSite)}</PillLink>}
          {repo && <PillLink href={repo}>{pick(ui.buttons.source)}</PillLink>}
        </div>
      </div>
    </div>
  )
}

/** Title, one bar of project tabs, the studio preview, then the facts of the chosen project. */
export function Projects() {
  const { pick } = useT()
  const [active, setActive] = useState(0)
  const project = featuredProjects[active]
  return (
    <section id="work" aria-labelledby="work-title" className="relative overflow-x-clip pt-28 d:scroll-mt-[-16px] d:pt-[120px]">
      <div aria-hidden="true" className="orb orb-work" />
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id="work-title" className="t-work m-0 text-strong">
            {pick(ui.sections.work.title)} <span className="text-accent">{pick(ui.sections.work.titleAccent)}</span>
          </h2>
          <a href="/work" className="hit gap-2.5 d:-mb-3 text-[15px] font-semibold text-strong">
            <span className="nav-link text-inherit">{pick(ui.sections.work.all)}</span>
            <span className="font-mono text-[13px] font-normal text-text-3">({featuredProjects.length})</span>
            <ArrowIcon size={15} className="text-accent" />
          </a>
        </Reveal>
        {project && (
          <>
            {featuredProjects.length > 1 && <Tabs active={active} onSelect={setActive} />}
            <div id="work-panel" role="tabpanel" aria-labelledby={`work-tab-${project.slug}`}>
              {/* not keyed: the frame stays and only its picture fades to the next project */}
              <Stage project={project} />
              <Info key={`${project.slug}-info`} project={project} index={active} />
            </div>
          </>
        )}
        <OtherProjects startIndex={featuredProjects.length} />
      </div>
    </section>
  )
}
