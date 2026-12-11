import { education, skills, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'

/** 3x2 grid split by 1px lines, then education rows and one paragraph beyond code. */
export function ToolkitBody() {
  const { pick, real } = useT()
  const groups = skills.groups.filter((g) => real(g.title) && real(g.items))
  const beyond = real(skills.beyondCode)

  return (
    <>
      {groups.length > 0 && (
        <Reveal className="mt-14">
          <dl className="m-0 grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 d:grid-cols-3">
            {groups.map((g, i) => (
              <div key={i} className="bg-bg p-[26px]">
                <dt className="t-h4">{pick(g.title)}</dt>
                <dd className="t-body m-0 mt-2.5 text-text-2">{pick(g.items)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      <div className="mt-20 grid grid-cols-1 gap-x-14 gap-y-12 d:grid-cols-[7fr_5fr]">
        {education.length > 0 && (
          <Reveal>
            <h3 id="education-title" className="t-h3 m-0">
              {pick(ui.sections.education.title)}
            </h3>
            <ul aria-labelledby="education-title" className="m-0 mt-6 list-none border-t border-line p-0">
              {education.map((item) => (
                <li key={item.title} className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[9.5rem_1fr]">
                  <span className="t-meta pt-0.5 text-text-3">{pick(item.period)}</span>
                  <span>
                    <span className="block font-semibold">{item.title}</span>
                    <span className="t-body block text-text-2">{pick(item.desc)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
        {beyond && (
          <Reveal>
            <h3 className="t-h3 m-0">{pick(ui.sections.toolkit.beyond)}</h3>
            <p className="t-body mt-6 mb-0 text-text-2">{beyond}</p>
          </Reveal>
        )}
      </div>
    </>
  )
}

/** Home page section. /toolkit shows the same body under its own page header. */
export function Toolkit() {
  const { pick } = useT()
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="container-x pt-28 d:pt-40">
      <SectionHeader id="toolkit-title" label={pick(ui.sections.toolkit.label)} title={pick(ui.sections.toolkit.title)} />
      <ToolkitBody />
    </section>
  )
}
