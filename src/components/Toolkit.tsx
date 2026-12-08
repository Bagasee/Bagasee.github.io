import { skills, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { Education } from './Education'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

/** Two-column definition list: category on the left, what is in it on the right. No icons. */
export function Toolkit() {
  const { pick, real } = useT()
  const groups = skills.groups.filter((g) => real(g.title) && real(g.items))
  const beyond = real(skills.beyondCode)

  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="container-x pt-[72px] lg:pt-24">
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionTitle id="toolkit-title" num="03">
            {pick(ui.sections.toolkit.title)}
          </SectionTitle>
        </Reveal>

        <Reveal className="lg:col-span-8">
          <dl className="m-0 border-t border-line">
            {groups.map((g, i) => (
              <div key={i} className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="t-ui font-semibold text-text">{pick(g.title)}</dt>
                <dd className="t-body m-0 text-text-2">{pick(g.items)}</dd>
              </div>
            ))}
          </dl>

          {beyond && (
            <div className="mt-10">
              <h3 className="t-ui m-0 font-semibold text-text">{pick(ui.sections.toolkit.beyond)}</h3>
              <p className="t-body measure mt-2 mb-0 text-text-2">{beyond}</p>
            </div>
          )}
        </Reveal>
      </div>

      <Education />
    </section>
  )
}
