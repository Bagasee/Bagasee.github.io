import { otherProjects, pad2, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'
import { SmartLink } from './ui/SmartLink'

/** A notebook list: number · name · one sentence · stack. One row per project. */
export function OtherProjects({ startIndex }: { startIndex: number }) {
  const { pick } = useT()
  if (otherProjects.length === 0) return null

  return (
    <div className="mt-16 lg:mt-24">
      <Reveal>
        <h3 id="other-title" className="t-h3 m-0">
          {pick(ui.sections.more.title)}
        </h3>
      </Reveal>
      <Reveal>
        <ol aria-labelledby="other-title" className="m-0 mt-6 list-none border-t border-line p-0">
          {otherProjects.map((p, i) => {
            const href = usableUrl(p.demoUrl) ?? usableUrl(p.repoUrl)
            return (
              <li
                key={p.slug}
                className="note-row grid grid-cols-[2.75rem_1fr] gap-x-4 gap-y-1 border-b border-line py-4 pr-3 pl-7 lg:grid-cols-[2.75rem_minmax(0,3fr)_minmax(0,5fr)_minmax(0,3fr)] lg:items-baseline lg:gap-x-6"
              >
                <span className="t-meta text-text-3">{pad2(startIndex + i + 1)}</span>
                <span className="t-ui font-semibold text-text">
                  {href ? (
                    <SmartLink href={href} className="text-link">
                      {p.title}
                    </SmartLink>
                  ) : (
                    p.title
                  )}
                </span>
                <span className="t-body col-start-2 text-text-2 lg:col-start-auto">{pick(p.summary)}</span>
                <span className="t-meta col-start-2 text-text-3 lg:col-start-auto">{p.tech.join(' · ')}</span>
              </li>
            )
          })}
        </ol>
      </Reveal>
    </div>
  )
}
