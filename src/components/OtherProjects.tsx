import { accentOf, otherProjects, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'
import { SmartLink } from './ui/SmartLink'

export function OtherProjects() {
  const { pick, fmt } = useT()
  if (otherProjects.length === 0) return null

  return (
    <section aria-labelledby="more-title" className="border-b border-ol bg-lo">
      <div className="container-x pt-6 pb-16 md:pt-8 md:pb-28">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h3 id="more-title" className="m-0 font-display text-2xl font-semibold">
            {pick(ui.sections.more.title)}
          </h3>
          <span className="mono text-xs text-ol2">{fmt(ui.sections.more.count, { n: otherProjects.length })}</span>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 md:grid-cols-4">
          {otherProjects.map((p, i) => {
            const color = accentOf(p.accent)
            const href = usableUrl(p.demoUrl) ?? usableUrl(p.repoUrl)
            const body = (
              <>
                <div className="font-display text-[17px] font-semibold">{p.title}</div>
                <p className="mt-1.5 mb-3 text-sm leading-[21px] text-var">{pick(p.summary)}</p>
                <div className="mono mt-auto text-[11px] uppercase" style={{ color }}>
                  {p.tech.join(' · ')}
                </div>
              </>
            )
            const cls = 'card flex h-full flex-col rounded-[14px] border border-ol bg-low p-5'
            return (
              <Reveal as="li" key={p.slug} delay={(i % 4) * 0.05}>
                {href ? (
                  <SmartLink href={href} className={cls} style={{ ['--pc' as string]: color }}>
                    {body}
                  </SmartLink>
                ) : (
                  <div className={cls} style={{ ['--pc' as string]: color }}>
                    {body}
                  </div>
                )}
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
