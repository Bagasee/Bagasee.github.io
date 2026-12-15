import type { CSSProperties, ReactNode } from 'react'
import { profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { useJakartaClock } from '../lib/useClock'
import { StackRail } from './StackRail'
import { ArrowIcon } from './ui/Icons'

/** Load delays in seconds: `m` per block on phones, `d` per column on desktop. */
const delay = (v: { m?: number; d?: number }) => ({ '--m': `${v.m ?? 0}s`, '--d': `${v.d ?? 0}s` }) as CSSProperties

/** Makes the giant word exactly as wide as its container (cqw); each spelling needs its own size. */
const WORD_SIZE = { en: '13.46cqw', id: '11.9cqw' }

/** City + live WIB time, e.g. "Tangerang Selatan · 16:33 WIB". */
function Whereabouts() {
  const { pick, real } = useT()
  const clock = useJakartaClock()
  const city = real(profile.facts.find((f) => f.key === 'location')?.title)
  return (
    <p className="m-0 font-mono whitespace-nowrap">
      {city}
      {city && clock && ' · '}
      {clock && (
        <>
          <span className="sr-only">{pick(ui.hero.clockLabel)}: </span>
          {clock} {pick(ui.hero.timezone)}
        </>
      )}
    </p>
  )
}

/** One block of the right column: small mono label, content under it, thin line between blocks. */
function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-l border-white/20 px-3 pt-3.5 pr-2.5 first:border-l-0 first:pl-0 last:pr-0 d:border-b d:border-l-0 d:border-white/18 d:px-0 d:py-[18px] d:first:pt-0 d:last:border-b-0 d:last:pb-0">
      <dt className="font-mono text-[10px] leading-[normal] text-white/70 d:text-[11px]">{label}</dt>
      <dd className="m-0 mt-1.5 text-[11px] leading-[1.4] text-white/85 d:mt-2 d:text-[13px] d:leading-normal">{children}</dd>
    </div>
  )
}

/** Orange in both themes. The portrait is part of the background image. */
export function Hero() {
  const { lang, pick, real } = useT()
  const status = real(profile.status)
  const role = real(profile.role)
  const line = real(profile.hero.line)
  const disciplines = (real(profile.hero.disciplines) ?? '').split('|').map((s) => s.trim()).filter(Boolean)
  const { education, experience, stack } = profile.hero
  // The last name always takes its own line
  const cut = profile.name.lastIndexOf(' ')

  return (
    <>
      <section id="hero" aria-labelledby="hero-title" className="hero studio">
        <picture>
          <source media="(min-width: 860px)" srcSet="/uploads/hero/hero-bg-desktop.webp" width={2160} height={1350} />
          <img
            src="/uploads/hero/hero-bg-mobile.webp"
            alt={pick(ui.hero.photoAlt)}
            width={975}
            height={2700}
            fetchPriority="high"
            className="hero-zoom absolute inset-0 h-full w-full object-cover object-bottom d:object-top"
          />
        </picture>
        <div aria-hidden="true" className="hero-fade" />

        <div className="container-x relative z-[3] pt-[94px] d:flex d:items-start d:justify-between d:pt-[170px]">
          <div className="hero-up-d d:w-80" style={delay({ d: 0.3 })}>
            {status && (
              <p className="hero-up-m m-0 flex items-center gap-[9px] font-mono text-[11px] text-white/85 d:gap-2.5 d:text-[12px]">
                <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-ok shadow-[0_0_0_4px_rgba(142,224,168,.18)] d:size-2" />
                {status}
              </p>
            )}
            <h1
              id="hero-title"
              className="hero-up-m m-0 mt-[18px] text-[38px] leading-[1.02] font-extrabold tracking-[-1.2px] [font-stretch:112%] d:mt-[22px] d:text-[40px]"
              style={delay({ m: 0.06 })}
            >
              {profile.name.slice(0, cut)}
              <br />
              {profile.name.slice(cut + 1)}
            </h1>
            {role && (
              <p
                className="hero-up-m m-0 mt-3.5 flex w-fit items-center gap-2.5 rounded-full border border-white/16 bg-[rgba(30,8,3,.5)] p-[5px] pr-4 text-sm leading-[normal] font-semibold d:mt-4 d:gap-3 d:p-1.5 d:pr-[18px] d:text-[15px] d:backdrop-blur-[10px]"
                style={delay({ m: 0.12 })}
              >
                <span aria-hidden="true" className="flex size-[30px] items-center justify-center rounded-full bg-white text-accent-2 d:size-[34px]">
                  <ArrowIcon className="size-3.5 d:size-4" />
                </span>
                {role}
              </p>
            )}
            {line && (
              <p className="hero-up-m m-0 mt-3.5 text-[15px] leading-[1.55] text-white/90 d:mt-4 d:leading-[1.6]" style={delay({ m: 0.18 })}>
                {line}
              </p>
            )}
            <div className="hero-up-m mt-5 flex items-center gap-[18px] text-sm leading-[normal] font-bold d:mt-6 d:gap-5" style={delay({ m: 0.24 })}>
              <a
                href="#work"
                className="hero-pill inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-[22px] text-accent-ink d:min-h-0 d:gap-2.5 d:py-3.5"
              >
                {pick(ui.buttons.viewWork)}
                <ArrowIcon className="size-3.5 d:size-[15px]" />
              </a>
              <a href="#contact" className="group inline-flex min-h-12 items-center d:min-h-11">
                <span className="underline decoration-white/50 underline-offset-[5px] transition-colors group-hover:decoration-white d:border-b d:border-white/45 d:pb-[3px] d:no-underline d:group-hover:border-white">
                  {pick(ui.buttons.contactMe)}
                </span>
              </a>
            </div>
          </div>

          <dl
            aria-label={pick(ui.hero.metricsLabel)}
            className="hero-up-m hero-up-d m-0 mt-[26px] grid grid-cols-3 border-t border-white/20 d:mt-5 d:block d:w-60 d:border-t-0"
            style={delay({ m: 0.3, d: 0.45 })}
          >
            <Fact label={pick(education.label)}>
              <span className="d:hidden">{pick(education.short)}</span>
              {education.items.map((e, i) => (
                <span key={i} className="hidden d:block d:not-last:mb-2.5">
                  <strong className="block text-[15px] leading-[1.35] font-bold text-white">{pick(e.title)}</strong>
                  {pick(e.sub)}
                </span>
              ))}
            </Fact>
            <Fact label={pick(experience.label)}>
              <span className="mb-1 block text-white d:mb-1.5">
                <span className="text-[22px] leading-none font-extrabold [font-stretch:125%] d:text-4xl d:leading-none">{pick(experience.value)}</span>{' '}
                <span className="d:hidden">{pick(experience.unitShort)}</span>
                <span className="hidden text-[15px] d:inline">{pick(experience.unit)}</span>
              </span>
              <span className="d:hidden">{pick(experience.short)}</span>
              <span className="hidden d:inline">{pick(experience.text)}</span>
            </Fact>
            <Fact label={pick(stack.label)}>
              <span className="d:hidden">{pick(stack.short)}</span>
              <span className="hidden d:inline">{pick(stack.text)}</span>
            </Fact>
          </dl>
        </div>

        <div className="absolute inset-x-0 bottom-3 z-[2] d:top-[650px] d:bottom-3">
          <div className="container-x flex h-full flex-col justify-between [container-type:inline-size]">
            <div className="hero-up-d mb-2.5 flex items-start justify-between text-[10px] leading-[normal] text-white/85 d:mb-0 d:text-xs d:leading-[normal]" style={delay({ d: 0.55 })}>
              <Whereabouts />
              <p className="m-0 font-mono tracking-[2px] whitespace-nowrap max-[389px]:tracking-[0.5px] d:font-sans d:tracking-[3px]">
                {disciplines.map((d, i) => (
                  <span key={d}>
                    {i > 0 && (
                      <span aria-hidden="true">
                        {' '}
                        <span className="hidden d:inline">{'\u00a0'}</span>|<span className="hidden d:inline">{'\u00a0'}</span>{' '}
                      </span>
                    )}
                    {d}
                  </span>
                ))}
              </p>
            </div>
            <div aria-hidden="true" className="hero-word" style={{ fontSize: WORD_SIZE[lang] }}>
              {pick(ui.hero.wordmark)}
            </div>
          </div>
        </div>
      </section>

      <div className="pt-12 d:pt-16">
        <StackRail />
      </div>
    </>
  )
}
