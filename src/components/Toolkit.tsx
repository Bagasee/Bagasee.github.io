import { education, experience, pad2, skills, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { iconPaths } from '../lib/icons'
import { BrandLogo } from './ui/BrandLogo'
import { Reveal } from './ui/Reveal'
import { SectionHeader } from './ui/SectionHeader'
import { TwoTone } from './ui/TwoTone'

/** "A, B (C, D)" becomes ["A", "B (C, D)"]: commas inside brackets do not split. */
const splitItems = (text: string) => text.split(/,\s*(?![^(]*\))/).map((s) => s.trim()).filter(Boolean)

/** Every tool that has a logo in the CMS: the Stack rail first, then the stacks of the positions. */
const logos = [...(skills.rail ?? []), ...experience.flatMap((job) => job.stack ?? [])]
  .filter((t) => t.label?.trim() && (t.icon || t.image))
  .sort((a, b) => b.label.length - a.label.length)

/** Logo of the tool named in an item ("PHP Native" finds PHP, "HTML" finds HTML5); the longest name wins.
 *  Otherwise the Simple Icons slug made from the name ("Chart.js" is chartdotjs), if that icon is in lib/icons.ts. */
function logoFor(item: string): { icon?: string; image?: string | null } | undefined {
  const words = ` ${item.replace(/\(.*?\)/g, '').trim().toLowerCase()} `
  const known = logos.find((r) => words.includes(` ${r.label.toLowerCase().replace(/\d+$/, '')} `))
  if (known) return known
  const slug = words.replaceAll('.', 'dot').replace(/[^a-z0-9]/g, '')
  return iconPaths[slug] ? { icon: slug } : undefined
}

/** Skill groups as folders, then education rows and one paragraph beyond code. */
export function ToolkitBody() {
  const { pick, real } = useT()
  const groups = skills.groups.filter((g) => real(g.title) && real(g.items))
  const beyond = real(skills.beyondCode)

  return (
    <>
      {groups.length > 0 && (
        <ul className="m-0 mt-14 grid list-none grid-cols-1 gap-x-7 gap-y-9 p-0 sm:grid-cols-2 d:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal as="li" key={i} className="kit sm:max-d:last:odd:col-span-2 d:last:nth-[3n+1]:col-span-3">
              <span aria-hidden="true" className="kit-tab" />
              <div className="kit-front">
                <span aria-hidden="true" className="t-meta-sm text-accent">
                  {pad2(i + 1)}
                </span>
                <h3 className="t-h3 mt-2 mb-0 text-strong">{pick(g.title)}</h3>
                <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
                  {splitItems(pick(g.items)).map((item) => {
                    const logo = logoFor(item)
                    return (
                      <li key={item} className="exp-tag">
                        {logo && <BrandLogo icon={logo.icon} image={logo.image} size={14} className="exp-tag-logo" />}
                        {item}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      )}

      <div className="mt-16 grid grid-cols-1 gap-7 d:grid-cols-[7fr_5fr]">
        {education.length > 0 && (
          <Reveal className="glass rounded-[22px] p-6 d:p-8">
            <h3 id="education-title" className="t-h3 m-0 text-strong">
              {pick(ui.sections.education.title)}
            </h3>
            <ul aria-labelledby="education-title" className="m-0 mt-6 list-none p-0">
              {education.map((item) => (
                <li key={item.title} className="grid grid-cols-1 gap-x-6 gap-y-1 border-t border-line py-4 last:pb-0 sm:grid-cols-[12rem_1fr]">
                  <span className="t-meta pt-0.5 text-accent">{pick(item.period)}</span>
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
          <Reveal className="studio studio-deep rounded-[22px] border border-line p-6 d:p-8">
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
      <SectionHeader id="toolkit-title" label={pick(ui.sections.toolkit.label)} title={<TwoTone title={ui.sections.toolkit.title} accent={ui.sections.toolkit.titleAccent} />} />
      <ToolkitBody />
    </section>
  )
}
