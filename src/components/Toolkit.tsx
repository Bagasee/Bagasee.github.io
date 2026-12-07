import { CodeXml, Database, Monitor, PenTool, Server, Smartphone, Wrench, type LucideIcon } from 'lucide-react'
import { accentOf, skills, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'

const icons: Record<string, LucideIcon> = {
  monitor: Monitor,
  'code-xml': CodeXml,
  database: Database,
  server: Server,
  smartphone: Smartphone,
  'pen-tool': PenTool,
}

export function Toolkit() {
  const { pick } = useT()
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="border-t border-ol">
      <div className="container-x sec-y">
        <Reveal>
          <div className="eyebrow">{pick(ui.sections.toolkit.eyebrow)}</div>
          <h2 id="toolkit-title" className="h2 mt-3.5 mb-10">
            {pick(ui.sections.toolkit.title)}
          </h2>
        </Reveal>

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 md:grid-cols-3">
          {skills.groups.map((g, i) => {
            const color = accentOf(g.accent)
            const Icon = icons[g.icon] ?? Wrench
            return (
              <Reveal as="li" key={g.icon + i} delay={(i % 3) * 0.06}>
                <div className="card h-full rounded-[18px] border border-ol bg-low p-[26px]" style={{ ['--pc' as string]: color }}>
                  <span
                    className="flex size-10 items-center justify-center rounded-[10px]"
                    style={{
                      color,
                      background: `color-mix(in srgb, ${color} 14%, transparent)`,
                      border: `1px solid color-mix(in srgb, ${color} 35%, transparent)`,
                    }}
                  >
                    <Icon size={20} strokeWidth={1.8} aria-hidden />
                  </span>
                  <h3 className="mt-[18px] mb-0 font-display text-lg font-semibold">{pick(g.title)}</h3>
                  <p className="mt-2 mb-0 text-[15px] leading-6 text-var">{pick(g.items)}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>

        <Reveal>
          <div
            className="mt-12 flex flex-wrap items-center gap-2.5 rounded-[18px] border border-ol px-6 py-6 md:px-7"
            style={{
              background:
                'linear-gradient(90deg, color-mix(in srgb, var(--acc) 8%, var(--low)), var(--low) 50%, color-mix(in srgb, var(--cor) 6%, var(--low)))',
            }}
          >
            <h3 className="mono m-0 mr-2.5 text-xs font-normal tracking-[1px] text-acc uppercase">{pick(ui.sections.toolkit.beyond)}</h3>
            <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
              {skills.beyondCode.map((item, i) => (
                <li key={i} className="rounded-full border border-ol bg-bg px-3.5 py-[7px] text-sm">
                  {pick(item)}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
