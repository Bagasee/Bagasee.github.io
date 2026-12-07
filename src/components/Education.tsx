import { accentOf, education, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'

export function Education() {
  const { pick } = useT()
  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-ol bg-lo">
      <div className="container-x py-16 md:py-24">
        <Reveal>
          <div className="eyebrow">{pick(ui.sections.education.eyebrow)}</div>
          <h2 id="education-title" className="sr-only">
            {pick(ui.sections.education.title)}
          </h2>
        </Reveal>
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {education.map((item, i) => {
            const color = accentOf(item.accent)
            return (
              <Reveal as="li" key={item.title} delay={i * 0.06}>
                <div style={{ borderTop: `2px solid ${color}` }} className="py-6">
                  <div className="mono text-xs uppercase" style={{ color }}>
                    {pick(item.period)}
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1.5 mb-0 text-[15px] leading-6 text-var">{pick(item.desc)}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
