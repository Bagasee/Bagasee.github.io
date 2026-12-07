import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { accentOf, isPlaceholder, profile, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { CountUp } from './ui/CountUp'
import { Grain } from './ui/Grain'
import { SmartLink } from './ui/SmartLink'

const delay = (i: number): CSSProperties => ({ animationDelay: `${i * 80}ms` })

function HeroBackdrop() {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: 'var(--aurora)' }}>
        <div className="conic absolute top-[-10%] left-1/2 h-[900px] w-[1400px] -translate-x-1/2" />
        <div className="blob top-[-200px] left-[-180px] size-[560px]" style={{ background: 'radial-gradient(circle, var(--b1), transparent 65%)' }} />
        <div
          className="blob top-10 right-[-160px] size-[520px]"
          style={{ background: 'radial-gradient(circle, var(--b2), transparent 65%)', animationDelay: '-8s', animationDuration: '26s' }}
        />
        <div
          className="blob top-[-160px] right-[22%] size-[380px]"
          style={{ background: 'radial-gradient(circle, var(--b3), transparent 65%)', animationDelay: '-14s', animationDuration: '30s' }}
        />
        <div className="horizon absolute right-[-15%] bottom-[-560px] left-[-15%] h-[680px] rounded-[50%]" />
      </div>
      <Grain opacity={0.08} />
      <div aria-hidden className="hero-grid mask-hero pointer-events-none absolute inset-0 opacity-40" />
    </>
  )
}

function Avatar() {
  const { pick } = useT()
  const photo = isPlaceholder(profile.photo) ? null : profile.photo
  return (
    <div className="size-14 shrink-0 rounded-full p-0.5" style={{ background: 'var(--brand-soft)' }}>
      {photo ? (
        <img src={photo} alt={pick(ui.hero.photoAlt)} width={52} height={52} className="size-full rounded-full bg-ct object-cover" />
      ) : (
        <div role="img" aria-label={pick(ui.hero.photoAlt)} className="mono flex size-full items-center justify-center rounded-full bg-ct text-[10px] text-var">
          {pick(ui.hero.photoPlaceholder)}
        </div>
      )}
    </div>
  )
}

export function Hero() {
  const { pick } = useT()
  const headline = pick(profile.headline)
  const github = usableUrl(profile.contact.github)

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-ol">
      <HeroBackdrop />

      <div className="container-x relative pt-16 pb-16 md:pt-28 md:pb-24">
        <div className="rise flex flex-wrap items-center gap-3.5" style={delay(0)}>
          <Avatar />
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-base font-semibold">{profile.name}</span>
            <span className="mono text-xs text-var">{profile.location}</span>
          </div>
          <span className="mono inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--mint)_35%,var(--ol))] bg-[color-mix(in_srgb,var(--mint)_8%,var(--low))] px-3.5 py-1.5 text-xs sm:ml-2">
            <span aria-hidden className="pulse-dot size-2 rounded-full bg-mint" />
            {pick(profile.status)}
          </span>
        </div>

        <h1
          id="hero-title"
          className="rise mt-10 max-w-[940px] font-display text-[40px] leading-[46px] font-bold tracking-[-2px] md:text-[68px] md:leading-[74px]"
          style={delay(1)}
        >
          {headline.before}
          <span className="gtext">{headline.highlight}</span>
          {headline.after}
        </h1>

        <p className="rise mt-7 max-w-[640px] text-[17px] leading-7 text-var md:text-[19px] md:leading-[30px]" style={delay(2)}>
          {pick(profile.intro)}
        </p>

        <div className="rise mt-9 flex flex-wrap gap-3" style={delay(3)}>
          <a href="#work" className="btn btn-brand inline-flex items-center gap-2 rounded-[10px] px-[22px] py-3.5 text-[15px] font-semibold">
            {pick(ui.buttons.viewWork)}
            <ArrowRight size={16} strokeWidth={2} aria-hidden />
          </a>
          <a
            href="#contact"
            className="btn inline-flex items-center gap-2 rounded-[10px] border border-ol bg-[color-mix(in_srgb,var(--low)_80%,transparent)] px-[22px] py-3.5 text-[15px] font-semibold text-on"
          >
            {pick(ui.buttons.getInTouch)}
          </a>
          {github && (
            <SmartLink href={github} className="btn lnk inline-flex items-center gap-1.5 rounded-[10px] px-[18px] py-3.5 text-[15px] font-semibold text-var">
              {pick(ui.buttons.github)}
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
            </SmartLink>
          )}
        </div>

        <ul aria-label={pick(ui.hero.metricsLabel)} className="rise mt-14 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-3" style={delay(4)}>
          {profile.metrics.map((m) => {
            const color = accentOf(m.accent)
            return (
              <li
                key={m.value}
                className="rounded-[14px] border border-ol px-6 py-[22px]"
                style={{
                  background: `linear-gradient(90deg, ${color}, transparent) top left / 64px 2px no-repeat, color-mix(in srgb, var(--low) 80%, transparent)`,
                }}
              >
                <div className="font-display text-[40px] leading-[44px] font-bold tabular-nums" style={{ color }}>
                  <CountUp value={m.value} />
                </div>
                <div className="mt-2 text-sm leading-[21px] text-var">{pick(m.label)}</div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
