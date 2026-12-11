import { otherProjects, pad2, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'
import { SmartLink } from './ui/SmartLink'

/** Rows, not cards: number · name · one sentence · stack. The name opens the case study when there is one. */
export function OtherProjects({ startIndex }: { startIndex: number }) {
  const { pick } = useT()
  if (otherProjects.length === 0) return null
  return (
    <div className="mt-24">
      <Reveal>
        <h3 id="other-title" className="t-h3 m-0">
          {pick(ui.sections.more.title)}
        </h3>
      </Reveal>
      <Reveal>
        <ol aria-labelledby="other-title" className="m-0 mt-6 list-none border-t border-line p-0">
          {otherProjects.map((p, i) => {
            const caseHref = p.case_study ? `/work/${p.slug}` : null
            const href = usableUrl(p.links?.live) ?? usableUrl(p.links?.repo)
            const name = p.short_title || pick(p.title)
            return (
              <li key={p.slug} className="row rounded-lg border-b border-line">
                <div className="shift grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 px-3 py-4 d:grid-cols-[2.5rem_minmax(0,3fr)_minmax(0,5fr)_minmax(0,3fr)] d:items-baseline d:gap-x-6">
                  <span className="t-meta text-text-3">{pad2(startIndex + i + 1)}</span>
                  <span className="font-semibold">
                    {caseHref ? (
                      <a href={caseHref} className="hit">
                        <span className="nav-link text-on">{name}</span>
                      </a>
                    ) : href ? (
                      <SmartLink href={href} className="hit">
                        <span className="nav-link text-on">{name}</span>
                      </SmartLink>
                    ) : (
                      name
                    )}
                  </span>
                  <span className="t-body col-start-2 text-text-2 d:col-start-auto">{pick(p.summary)}</span>
                  <span className="t-meta col-start-2 text-text-3 d:col-start-auto">{p.stack.join(' · ')}</span>
                </div>
              </li>
            )
          })}
        </ol>
      </Reveal>
    </div>
  )
}
