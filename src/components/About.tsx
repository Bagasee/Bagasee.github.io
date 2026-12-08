import { profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'
import { SectionTitle } from './ui/SectionTitle'

/** Two editorial columns: a statement plus body text, and a quiet definition list. */
export function About() {
  const { pick, real } = useT()
  const statement = real(profile.statement)
  const paragraphs = profile.about.map((p) => real(p)).filter((p): p is string => p !== null)
  const facts = profile.facts.filter((f) => real(f.title))

  return (
    <section id="about" aria-labelledby="about-title" className="container-x pt-12 lg:pt-24">
      <Reveal>
        <SectionTitle id="about-title">{pick(ui.sections.about.title)}</SectionTitle>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          {statement && <p className="t-statement m-0 text-text">{statement}</p>}
          {paragraphs.map((p, i) => (
            <p key={i} className="t-body measure mt-6 mb-0 text-text-2">
              {p}
            </p>
          ))}
        </Reveal>

        {facts.length > 0 && (
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <dl className="m-0">
              {facts.map((f) => {
                const sub = real(f.sub)
                return (
                  <div key={f.key} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-line py-4 first:border-t-0 first:pt-1 lg:grid-cols-1 lg:gap-1">
                    <dt className="t-meta text-text-3">{pick(f.label)}</dt>
                    <dd className="m-0">
                      <span className="t-ui block text-text">{pick(f.title)}</span>
                      {sub && <span className="t-ui block font-normal text-text-2">{sub}</span>}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  )
}
