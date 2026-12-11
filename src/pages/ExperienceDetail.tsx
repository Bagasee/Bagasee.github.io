import { type ReactNode, useId } from 'react'
import { ProjectChips, StackChips } from '../components/Experience'
import { Gallery } from '../components/ui/Gallery'
import { Reveal } from '../components/ui/Reveal'
import { type Experience as Job, experience, experienceSlug, isPlaceholder, pad2, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { useActiveId } from '../lib/useActiveId'

const at = (s: number) => ({ animationDelay: `${s}s` })
const text = ui.pages.experience

type SectionKey = keyof typeof text.sections
interface Section {
  key: SectionKey
  id: string
  body: ReactNode
}

/** Builds only the sections that have content; numbering follows what is shown. */
function useSections(job: Job, projectsLabelId: string): Section[] {
  const { real } = useT()
  const out: Section[] = []

  // A blank line in the CMS text starts a new paragraph.
  const about = real(job.about)?.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) ?? []
  if (about.length > 0)
    out.push({
      key: 'overview',
      id: 'xp-overview',
      body: (
        <div className="flex flex-col gap-5">
          {about.map((p, i) => (
            <p key={i} className="t-body-lg m-0 text-text-2">
              {p}
            </p>
          ))}
        </div>
      ),
    })

  const points = job.points.map((p) => real(p)).filter((p): p is string => !!p)
  if (points.length > 0)
    out.push({
      key: 'work',
      id: 'xp-work',
      body: (
        <ol className="m-0 list-none border-t border-line p-0">
          {points.map((pt, i) => (
            <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-line py-5">
              <span className="t-meta pt-1 text-accent">{pad2(i + 1)}</span>
              <span className="t-body text-on">{pt}</span>
            </li>
          ))}
        </ol>
      ),
    })

  const highlights = (job.highlights ?? []).map((h) => ({ title: real(h.title), text: real(h.text) })).filter((h) => h.title)
  if (highlights.length > 0)
    out.push({
      key: 'highlights',
      id: 'xp-highlights',
      body: (
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 d:grid-cols-2">
          {highlights.map((h, i) => (
            <li key={i} className="glass lift rounded-[18px] p-[22px]">
              <span className="t-meta-sm text-accent">{pad2(i + 1)}</span>
              <h3 className="t-h4 mt-2.5 mb-1.5">{h.title}</h3>
              {h.text && <p className="m-0 text-sm leading-[1.6] text-text-2">{h.text}</p>}
            </li>
          ))}
        </ul>
      ),
    })

  const hasStack = (job.stack ?? []).some((s) => s.label?.trim())
  const hasProjects = (job.projects ?? []).length > 0
  if (hasStack || hasProjects)
    out.push({
      key: 'tools',
      id: 'xp-tools',
      body: (
        <>
          <StackChips job={job} />
          <ProjectChips job={job} labelId={projectsLabelId} className={hasStack ? 'mt-5' : undefined} />
        </>
      ),
    })

  const evidence = (job.evidence ?? [])
    .filter((e) => !isPlaceholder(e.image))
    .map((e) => ({ image: e.image, caption: real(e.caption), group: real(e.group) }))
  if (evidence.length > 0) out.push({ key: 'evidence', id: 'xp-evidence', body: <Gallery items={evidence} /> })

  return out
}

/** /experience/<slug>: one position in full, with its evidence. */
export function ExperienceDetail({ job }: { job: Job }) {
  const { pick, fmt, real } = useT()
  const projectsLabelId = useId()
  const sections = useSections(job, projectsLabelId)
  const active = useActiveId(sections.map((s) => s.id))
  const index = experience.indexOf(job)
  const next = experience[(index + 1) % experience.length]
  const note = real(job.companyNote)

  const facts = [
    { label: pick(text.info.company), value: note ? `${job.company} · ${note}` : job.company },
    { label: pick(text.info.period), value: pick(job.period) },
    ...(job.location?.trim() ? [{ label: pick(text.info.location), value: job.location.trim() }] : []),
    { label: pick(text.info.status), value: pick(job.current ? text.info.current : text.info.past) },
  ]

  return (
    <main id="main" className="container-x">
      <nav aria-label={pick(ui.work.breadcrumb)} className="wd t-meta mt-12 flex items-center gap-2 text-text-2 d:mt-14">
        <a href="/experience" className="hit hover:text-on">
          {pick(text.label)}
        </a>{' '}
        <span aria-hidden="true" className="text-accent">
          /
        </span>{' '}
        <span aria-current="page" className="text-on">
          {job.company}
        </span>
      </nav>
      <p className="wd sec-label mt-7 mb-0" style={at(0.05)}>
        {fmt(text.position, { n: pad2(index + 1) })}
      </p>
      <h1 className="wd t-case mt-3.5 mb-0 max-w-[980px]" style={at(0.1)}>
        {job.role}
      </h1>
      {real(job.summary) && (
        <p className="wd mt-6 mb-0 max-w-[680px] text-[17px] leading-[1.6] text-text-2 d:text-[19px]" style={at(0.2)}>
          {real(job.summary)}
        </p>
      )}

      <dl
        aria-label={pick(text.info.label)}
        className="glass wd m-0 mt-10 grid grid-cols-1 rounded-[20px] p-1.5 sm:grid-cols-3"
        style={at(0.3)}
      >
        {facts.map((f) => (
          <div key={f.label} className="info-cell px-[18px] py-4">
            <dt className="t-meta-sm text-text-3">{f.label}</dt>
            <dd className="m-0 mt-1.5 text-[15px]">{f.value}</dd>
          </div>
        ))}
      </dl>

      {sections.length > 0 && (
        <div className="mt-24 grid grid-cols-1 items-start gap-16 d:mt-[120px] d:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="sticky top-[110px] hidden d:block">
            <p className="t-meta-sm m-0 mb-3.5 text-text-3">{pick(ui.work.onThisPage)}</p>
            <ul className="m-0 list-none p-0">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="toc-link" aria-current={active === s.id ? 'true' : undefined}>
                    <span aria-hidden="true" className="toc-mark" />
                    {pick(text.sections[s.key].label)}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <article className="flex max-w-[760px] flex-col gap-20 d:gap-[104px]">
            {sections.map((s, i) => (
              <Reveal as="section" key={s.id} id={s.id}>
                <p className="sec-label m-0">
                  {pad2(i + 1)} / {pick(text.sections[s.key].label)}
                </p>
                <h2 className="t-h2-case mt-3 mb-6">{pick(text.sections[s.key].title)}</h2>
                {s.body}
              </Reveal>
            ))}
          </article>
        </div>
      )}

      {next && next !== job && (
        <Reveal as="div" className="mt-28 d:mt-[140px]">
          <a href={`/experience/${experienceSlug(next)}`} className="glass lift flex items-center justify-between gap-6 rounded-3xl px-7 py-8 d:px-9">
            <span>
              <span className="t-meta block text-text-3">{pick(text.next)}</span>
              <span className="t-h2-case mt-2 block">{next.role}</span>
              <span className="t-meta mt-2 block text-text-2">{next.company}</span>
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
