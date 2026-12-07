import { accentOf, profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'

export function About() {
  const { pick } = useT()
  const [lead, ...rest] = profile.about

  return (
    <section id="about" aria-labelledby="about-title" className="container-x sec-y">
      <Reveal>
        <div className="eyebrow">{pick(ui.sections.about.eyebrow)}</div>
        <h2 id="about-title" className="h2 mt-3.5 mb-10 max-w-[720px]">
          {pick(profile.aboutTitle)}
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Reveal className="md:col-span-2 md:row-span-2">
          <div className="card about-main flex h-full flex-col gap-4 rounded-[18px] p-6 md:p-8" style={{ ['--pc' as string]: 'var(--acc)' }}>
            <p className="m-0 text-lg leading-[29px]">{pick(lead)}</p>
            {rest.map((para, i) => (
              <p key={i} className={`m-0 text-base leading-[26px] text-var ${i === rest.length - 1 ? 'mt-auto' : ''}`}>
                {pick(para)}
              </p>
            ))}
          </div>
        </Reveal>

        {profile.facts.map((fact, i) => {
          const color = accentOf(fact.accent)
          return (
            <Reveal key={fact.key} delay={0.06 * (i + 1)}>
              <div
                className="card h-full rounded-[18px] border border-ol p-6"
                style={{
                  ['--pc' as string]: color,
                  background: `linear-gradient(180deg, color-mix(in srgb, ${color} 10%, var(--low)), var(--low) 60%)`,
                }}
              >
                <div className="mono text-[11px] leading-4 tracking-[1px] uppercase" style={{ color }}>
                  {pick(fact.label)}
                </div>
                <div className="mt-2.5 font-display text-lg leading-6 font-semibold">{pick(fact.title)}</div>
                <div className="mt-1 text-sm text-var">{pick(fact.sub)}</div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
