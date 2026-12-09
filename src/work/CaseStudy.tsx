import { useEffect, useRef, useState, type ReactNode } from 'react'
import { caseStudies, hostOf, isExternal, isPlaceholder, pad2, type Project, statusChip, ui, usableUrl, youtubeId } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from '../components/ui/Reveal'
import { SmartLink } from '../components/ui/SmartLink'
import { StatusChip } from '../components/ui/StatusChip'

const at = (s: number) => ({ animationDelay: `${s}s` })

type SectionKey = keyof typeof ui.work.sections
interface Section {
  key: SectionKey
  id: string
  body: ReactNode
}

/** Highlights the TOC item of the section nearest the top of the viewport (IntersectionObserver). */
function useActiveId(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null)
  const key = ids.join('|')
  useEffect(() => {
    const els = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (els.length === 0) return
    const visible = new Map<string, boolean>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting)
        const first = els.find((el) => visible.get(el.id))
        if (first) setActive(first.id)
      },
      { rootMargin: '-110px 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key])
  return active
}

function InfoStrip({ project }: { project: Project }) {
  const { pick, real } = useT()
  const rows = (['role', 'period', 'team', 'context'] as const)
    .map((k) => ({ k, label: pick(ui.work.info[k]), value: real(project[k]) }))
    .filter((r): r is { k: typeof r.k; label: string; value: string } => r.value !== null)
  const status = statusChip(project.status)
  const stack = project.stack.length > 0 ? project.stack.join(' · ') : null
  const count = rows.length + (status ? 1 : 0) + (stack ? 1 : 0)
  if (count === 0) return null
  return (
    <dl
      aria-label={pick(ui.work.info.label)}
      className="glass wd m-0 mt-10 grid grid-cols-1 rounded-[20px] p-1.5 sm:grid-cols-2 d:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"
      style={{ ...at(0.3), ['--n' as string]: count }}
    >
      {rows.map((r) => (
        <div key={r.k} className="info-cell px-[18px] py-4">
          <dt className="t-meta-sm text-text-3">{r.label}</dt>
          <dd className="m-0 mt-1.5 text-[15px]">{r.value}</dd>
        </div>
      ))}
      {status && (
        <div className="info-cell px-[18px] py-4">
          <dt className="t-meta-sm text-text-3">{pick(ui.work.info.status)}</dt>
          <dd className="m-0 mt-1.5">
            <StatusChip status={status} />
          </dd>
        </div>
      )}
      {stack && (
        <div className="info-cell px-[18px] py-4">
          <dt className="t-meta-sm text-text-3">{pick(ui.work.info.stack)}</dt>
          <dd className="t-meta m-0 mt-1.5 text-text-2">{stack}</dd>
        </div>
      )}
    </dl>
  )
}

function Cover({ project }: { project: Project }) {
  const { pick, real } = useT()
  const cover = isPlaceholder(project.cover) ? null : project.cover
  if (!cover) return null
  const domain = hostOf(usableUrl(project.links?.live) ?? usableUrl(project.links?.demo))
  const caption = real(project.cover_caption)
  return (
    <Reveal as="div" className="mt-16">
      <figure className="m-0">
        <div className="glass cover-glow rounded-3xl p-2.5">
          {domain && (
            <div className="t-meta flex h-[34px] items-center gap-2.5 px-2.5 text-text-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {domain}
            </div>
          )}
          <img
            src={cover}
            alt={pick(project.title)}
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="block aspect-video w-full rounded-2xl object-cover object-top"
          />
        </div>
        {caption && <figcaption className="t-meta mt-3 text-text-3">{caption}</figcaption>}
      </figure>
    </Reveal>
  )
}

/**
 * An unlisted YouTube walkthrough for projects without a public site. Uses the no-cookie domain and
 * loads lazily, so nothing is fetched from YouTube until the visitor scrolls near it.
 */
function Video({ project }: { project: Project }) {
  const { pick, fmt } = useT()
  const id = youtubeId(project.video)
  if (!id) return null
  return (
    <Reveal as="div" className="mt-10">
      <div className="glass rounded-3xl p-2.5">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
          title={fmt(ui.work.video, { title: pick(project.title) })}
          width={1600}
          height={900}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          className="block aspect-video h-auto w-full rounded-2xl border-0 bg-bg"
        />
      </div>
    </Reveal>
  )
}

function Flow({ steps }: { steps: { label: string; note?: string }[] }) {
  const { fmt } = useT()
  return (
    <div className="glass rounded-[20px] p-5 d:p-7">
      <ol
        aria-label={fmt(ui.work.flow, { steps: steps.map((s) => s.label).join(', ') })}
        className="t-meta m-0 flex list-none flex-col items-stretch gap-2 p-0 text-center d:flex-row d:items-center"
      >
        {steps.map((s, i) => {
          const last = i === steps.length - 1
          return (
            <li key={`${s.label}-${i}`} className="flex flex-col items-stretch gap-2 d:flex-1 d:flex-row d:items-center">
              <div className={`flow-box flex-1 rounded-[10px] px-2 py-3.5 ${last ? 'flow-box-last' : ''}`}>
                <span className="block text-on">{s.label}</span>
                {s.note && <span className="block text-text-3">{s.note}</span>}
              </div>
              {!last && (
                <span aria-hidden="true" className="text-accent">
                  <span className="d:hidden">↓</span>
                  <span className="hidden d:inline">→</span>
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

type GalleryItem = { image: string; caption: string | null; group: string | null }

/**
 * Screens in a grid, split under a small heading per group (e.g. Home page, Other pages, Admin)
 * in the order the groups first appear. Opens a lightbox that steps through every image.
 */
function Gallery({ items }: { items: GalleryItem[] }) {
  const { pick, fmt } = useT()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const returnTo = useRef<HTMLButtonElement | null>(null)
  const [current, setCurrent] = useState<number | null>(null)
  const open = (i: number, button: HTMLButtonElement) => {
    returnTo.current = button
    setCurrent(i)
    dialogRef.current?.showModal()
  }
  const step = (d: number) => setCurrent((c) => (c === null ? c : (c + d + items.length) % items.length))
  const item = current === null ? null : items[current]
  const many = items.length > 1

  const groups: { name: string | null; entries: { g: GalleryItem; i: number }[] }[] = []
  items.forEach((g, i) => {
    const found = groups.find((x) => x.name === g.group)
    if (found) found.entries.push({ g, i })
    else groups.push({ name: g.group, entries: [{ g, i }] })
  })

  return (
    <>
      {groups.map((grp, gi) => (
        <div key={grp.name ?? `group-${gi}`} className={gi > 0 ? 'mt-10' : undefined}>
          {grp.name && groups.length > 1 && <h3 className="t-meta m-0 mb-4 text-text-2">{grp.name}</h3>}
          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 d:grid-cols-3">
            {grp.entries.map(({ g, i }) => (
              <li key={g.image}>
                <button
                  type="button"
                  onClick={(e) => open(i, e.currentTarget)}
                  aria-label={`${pick(ui.work.openImage)}${g.caption ? `: ${g.caption}` : ''}`}
                  className="glass lift block w-full overflow-hidden rounded-[14px] p-0"
                >
                  <img src={g.image} alt="" width={800} height={450} loading="lazy" decoding="async" className="block aspect-video w-full object-cover object-top" />
                </button>
                {g.caption && <p className="t-meta mt-2 mb-0 text-text-3">{g.caption}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={item?.caption ?? pick(ui.work.sections.gallery.title)}
        onClose={() => {
          setCurrent(null)
          returnTo.current?.focus()
        }}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (!many) return
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {item && (
          <figure className="m-0">
            <img src={item.image} alt={item.caption ?? ''} className="block max-h-[78vh] w-auto max-w-full rounded-2xl" />
            {item.caption && <figcaption className="t-meta mt-3 text-text-2">{item.caption}</figcaption>}
          </figure>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
          {many && current !== null && (
            <>
              <span className="t-meta mr-auto text-text-3" aria-live="polite">
                {fmt(ui.work.imageCount, { n: String(current + 1), total: String(items.length) })}
              </span>
              <button type="button" className="btn btn-secondary glass" onClick={() => step(-1)}>
                {pick(ui.work.prevImage)}
              </button>
              <button type="button" className="btn btn-secondary glass" onClick={() => step(1)}>
                {pick(ui.work.nextImage)}
              </button>
            </>
          )}
          <form method="dialog">
            <button type="submit" className="btn btn-secondary glass" autoFocus>
              {pick(ui.work.closeImage)}
            </button>
          </form>
        </div>
      </dialog>
    </>
  )
}

/** Builds only the sections that have content; numbering follows what is shown. */
function useSections(project: Project): Section[] {
  const { pick, real } = useT()
  const out: Section[] = []

  const context = real(project.context_problem)
  if (context) out.push({ key: 'context', id: 'cs-context', body: <p className="t-body-lg m-0 text-text-2">{context}</p> })

  const features = (project.features ?? []).map((f) => ({ title: real(f.title), text: real(f.text) })).filter((f) => f.title)
  if (features.length > 0)
    out.push({
      key: 'built',
      id: 'cs-built',
      body: (
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 d:grid-cols-2">
          {features.map((f, i) => (
            <li key={i} className="glass lift rounded-[18px] p-[22px]">
              <span className="t-meta-sm text-accent">{pad2(i + 1)}</span>
              <h3 className="t-h4 mt-2.5 mb-1.5">{f.title}</h3>
              {f.text && <p className="m-0 text-sm leading-[1.6] text-text-2">{f.text}</p>}
            </li>
          ))}
        </ul>
      ),
    })

  const steps = (project.architecture?.steps ?? []).filter((s) => !isPlaceholder(s.label))
  const archImage = isPlaceholder(project.architecture?.image) ? null : project.architecture?.image
  const decisions = (project.decisions ?? []).map((d) => ({ title: real(d.title), reason: real(d.reason) })).filter((d) => d.title)
  if (steps.length > 0 || archImage || decisions.length > 0)
    out.push({
      key: 'decisions',
      id: 'cs-decisions',
      body: (
        <>
          {archImage ? (
            <img src={archImage} alt={pick(ui.work.sections.decisions.title)} loading="lazy" className="block w-full rounded-[20px]" />
          ) : (
            steps.length > 0 && <Flow steps={steps} />
          )}
          {decisions.length > 0 && (
            <dl className="m-0 mt-8 flex flex-col gap-6">
              {decisions.map((d, i) => (
                <div key={i} className="border-t border-line pt-5">
                  <dt className="t-h4">{d.title}</dt>
                  {d.reason && <dd className="t-body m-0 mt-2 text-text-2">{d.reason}</dd>}
                </div>
              ))}
            </dl>
          )}
        </>
      ),
    })

  const challenges = (project.challenges ?? [])
    .map((c) => ({ challenge: real(c.challenge), solution: real(c.solution) }))
    .filter((c): c is { challenge: string; solution: string } => Boolean(c.challenge && c.solution))
  if (challenges.length > 0)
    out.push({
      key: 'challenges',
      id: 'cs-challenges',
      body: (
        <div className="glass overflow-hidden rounded-[20px]">
          {challenges.map((c, i) => (
            <div key={i} className="grid grid-cols-1 border-line not-last:border-b d:grid-cols-2">
              <div className="p-[22px]">
                <p className="t-meta-sm m-0 text-text-3">{pick(ui.work.challenge)}</p>
                <p className="t-body mt-2.5 mb-0">{c.challenge}</p>
              </div>
              <div className="border-t border-line p-[22px] d:border-t-0 d:border-l">
                <p className="t-meta-sm m-0 text-accent">{pick(ui.work.solution)}</p>
                <p className="t-body mt-2.5 mb-0 text-text-2">{c.solution}</p>
              </div>
            </div>
          ))}
        </div>
      ),
    })

  const results = (project.results ?? [])
    .map((r) => ({ value: isPlaceholder(r.value) ? null : r.value, text: real(r.text) }))
    .filter((r) => r.text)
  if (results.length > 0)
    out.push({
      key: 'results',
      id: 'cs-results',
      body: (
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 d:grid-cols-3">
          {results.map((r, i) => (
            <li key={i} className="glass lift rounded-[18px] p-[22px]">
              {r.value && <p className="t-result m-0 text-accent">{r.value}</p>}
              <p className={`m-0 text-sm leading-[1.55] ${r.value ? 'mt-1.5 text-text-2' : 'text-on'}`}>{r.text}</p>
            </li>
          ))}
        </ul>
      ),
    })

  const next = real(project.improvements)
  if (next) out.push({ key: 'next', id: 'cs-next', body: <p className="t-body-lg m-0 text-text-2">{next}</p> })

  const gallery = (project.gallery ?? [])
    .filter((g) => !isPlaceholder(g.image))
    .map((g) => ({ image: g.image, caption: real(g.caption), group: real(g.group) }))
  if (gallery.length > 0) out.push({ key: 'gallery', id: 'cs-gallery', body: <Gallery items={gallery} /> })

  return out
}

export function CaseStudy({ project }: { project: Project }) {
  const { pick, fmt, real } = useT()
  const sections = useSections(project)
  const active = useActiveId(sections.map((s) => s.id))
  const number = caseStudies.findIndex((p) => p.slug === project.slug) + 1
  const next = caseStudies[number % caseStudies.length]
  const live = usableUrl(project.links?.live)
  const repo = usableUrl(project.links?.repo)
  const demo = usableUrl(project.links?.demo)
  const download = usableUrl(project.links?.download)
  const demoNote = real(project.demo_note)
  const short = project.short_title || pick(project.title)

  return (
    <main id="main" className="container-x">
      <nav aria-label={pick(ui.work.breadcrumb)} className="wd t-meta mt-12 flex items-center gap-2 text-text-2 d:mt-14">
        <a href="/work" className="hit hover:text-on">
          {pick(ui.work.label)}
        </a>{' '}
        <span aria-hidden="true" className="text-accent">
          /
        </span>{' '}
        <span aria-current="page" className="text-on">
          {short}
        </span>
      </nav>
      <p className="wd sec-label mt-7 mb-0" style={at(0.05)}>
        {fmt(ui.work.caseLabel, { n: pad2(number) })}
      </p>
      <h1 className="wd t-case mt-3.5 mb-0 max-w-[980px]" style={at(0.1)}>
        {pick(project.title)}
      </h1>
      <p className="wd mt-6 mb-0 max-w-[680px] text-[17px] leading-[1.6] text-text-2 d:text-[19px]" style={at(0.2)}>
        {pick(project.summary)}
      </p>

      <InfoStrip project={project} />

      {(live || demo || repo || download) && (
        <div className="wd mt-5 flex flex-wrap gap-2.5" style={at(0.38)}>
          {live && (
            <SmartLink href={live} className="btn btn-primary">
              {pick(ui.buttons.visitSite)}
            </SmartLink>
          )}
          {demo && (
            <SmartLink href={demo} className={live ? 'btn btn-secondary glass' : 'btn btn-primary'}>
              {pick(ui.buttons.openDemo)}
            </SmartLink>
          )}
          {repo && (
            <SmartLink href={repo} className="btn btn-secondary glass">
              {pick(ui.buttons.source)}
            </SmartLink>
          )}
          {download && (
            <SmartLink href={download} download={isExternal(download) ? undefined : ''} className="btn btn-secondary glass">
              {pick(ui.buttons.download)}
            </SmartLink>
          )}
        </div>
      )}
      {demoNote && (
        <p className="wd t-meta mt-3 mb-0 max-w-[680px] text-text-3" style={at(0.4)}>
          {demoNote}
        </p>
      )}

      <Cover project={project} />
      <Video project={project} />

      {sections.length > 0 && (
        <div className="mt-24 grid grid-cols-1 items-start gap-16 d:mt-[120px] d:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="sticky top-[110px] hidden d:block">
            <p className="t-meta-sm m-0 mb-3.5 text-text-3">{pick(ui.work.onThisPage)}</p>
            <ul className="m-0 list-none p-0">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="toc-link" aria-current={active === s.id ? 'true' : undefined}>
                    <span aria-hidden="true" className="toc-mark" />
                    {pick(ui.work.sections[s.key].label)}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <article className="flex max-w-[760px] flex-col gap-20 d:gap-[104px]">
            {sections.map((s, i) => (
              <Reveal as="section" key={s.id} id={s.id}>
                <p className="sec-label m-0">
                  {pad2(i + 1)} / {pick(ui.work.sections[s.key].label)}
                </p>
                <h2 className="t-h2-case mt-3 mb-6">{pick(ui.work.sections[s.key].title)}</h2>
                {s.body}
              </Reveal>
            ))}
          </article>
        </div>
      )}

      {next && next.slug !== project.slug && (
        <Reveal as="div" className="mt-28 d:mt-[140px]">
          <a href={`/work/${next.slug}`} className="glass lift flex items-center justify-between gap-6 rounded-3xl px-7 py-8 d:px-9">
            <span>
              <span className="t-meta block text-text-3">{pick(ui.work.nextCase)}</span>
              <span className="t-h2-case mt-2 block">{next.short_title || pick(next.title)}</span>
            </span>
            <span aria-hidden="true" className="text-[28px] font-bold text-accent">
              →
            </span>
          </a>
        </Reveal>
      )}
    </main>
  )
}
