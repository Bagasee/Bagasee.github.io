import { education, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'

/** Three plain rows under the toolkit: year · institution · what it was. */
export function Education() {
  const { pick } = useT()
  if (education.length === 0) return null
  return (
    <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-6 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <h3 id="education-title" className="t-h3 m-0">
          {pick(ui.sections.education.title)}
        </h3>
      </Reveal>
      <Reveal className="lg:col-span-8">
        <ul aria-labelledby="education-title" className="m-0 list-none border-t border-line p-0">
          {education.map((item) => (
            <li key={item.title} className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr]">
              <span className="t-meta pt-0.5 text-text-3">{pick(item.period)}</span>
              <span>
                <span className="t-ui block font-semibold text-text">{item.title}</span>
                <span className="t-body block text-text-2">{pick(item.desc)}</span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  )
}
