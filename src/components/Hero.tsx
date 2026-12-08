import { Fragment, useState, type CSSProperties } from 'react'
import { isPlaceholder, profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { useJakartaClock } from '../lib/useClock'
import { Reveal } from './ui/Reveal'

const at = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` })

/** Splits a phrase into words so each can arrive on its own (DESIGN.md section 8). */
const words = (text: string) => text.split(/\s+/).filter(Boolean)

/** The portrait, or the "BS" initials while no photo exists (DESIGN.md section 11). */
function Photo({ eager = false }: { eager?: boolean }) {
  const { pick } = useT()
  const [failed, setFailed] = useState(false)
  const photo = isPlaceholder(profile.photo) || failed ? null : profile.photo
  if (!photo) {
    return (
      <div role="img" aria-label={pick(ui.hero.photoAlt)} className="flex h-full items-center justify-center font-extrabold text-text-2 [font-stretch:125%]">
        BS
      </div>
    )
  }
  return (
    <img
      src={photo}
      alt={pick(ui.hero.photoAlt)}
      width={720}
      height={960}
      fetchPriority={eager ? 'high' : 'auto'}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-[center_28%]"
    />
  )
}

/** City + live WIB time, e.g. "Tangerang Selatan · 16:33 WIB". */
function Whereabouts({ className = '' }: { className?: string }) {
  const { pick, real } = useT()
  const clock = useJakartaClock()
  const city = real(profile.facts.find((f) => f.key === 'location')?.title)
  return (
    <p className={`t-meta m-0 text-text-3 ${className}`}>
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

/** Desktop: one framed portrait with a short caption. Nothing else competes with the headline. */
function Portrait() {
  const { real } = useT()
  const role = real(profile.role)
  return (
    <figure className="wd m-0 hidden w-full d:block" style={at(0.35)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line text-6xl" style={{ background: 'linear-gradient(180deg, var(--surface-1), var(--surface-2))' }}>
        <Photo eager />
      </div>
      <figcaption className="mt-5">
        <span aria-hidden="true" className="block h-0.5 w-6 bg-accent" />
        <p className="m-0 mt-3 text-lg font-bold [font-stretch:112%]">{profile.name}</p>
        {role && <p className="m-0 mt-0.5 text-sm text-text-2">{role}</p>}
        <Whereabouts className="mt-2" />
      </figcaption>
    </figure>
  )
}

/** Mobile: the same identity as a compact row, so the hero still fits one screen. */
function IdentityRow() {
  return (
    <div className="wd flex items-center gap-3.5 d:hidden">
      <div className="size-14 shrink-0 overflow-hidden rounded-2xl border border-line text-lg" style={{ background: 'linear-gradient(180deg, var(--surface-1), var(--surface-2))' }}>
        <Photo />
      </div>
      <div className="min-w-0">
        <p className="m-0 text-base font-bold [font-stretch:112%]">{profile.name}</p>
        <Whereabouts className="mt-0.5" />
      </div>
    </div>
  )
}

export function Hero() {
  const { pick, real } = useT()
  const headline = pick(profile.headline)
  const status = real(profile.status)
  const stack = (profile.stack ?? []).filter((s) => !isPlaceholder(s))
  const email = isPlaceholder(profile.contact.email) ? null : profile.contact.email
  // Punctuation right after the key phrase ("." or ",") stays on its line instead of wrapping alone
  // The CMS may save an empty "after" as null
  const after = headline.after ?? ''
  const glued = headline.highlight && !/^\s/.test(after) ? (after.match(/^\S+/)?.[0] ?? '') : ''
  const rest = after.slice(glued.length)
  let i = 0
  const step = () => at(0.05 + 0.05 * i++)

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="hero-screen container-x grid grid-cols-1 content-center gap-12 py-6 d:grid-cols-[minmax(0,1fr)_minmax(240px,300px)] d:items-center d:gap-16 d:py-12"
      >
        <div>
          <IdentityRow />
          {status && (
            <p className="wd t-meta m-0 mt-5 flex items-center gap-3 text-[13px] text-text-2 d:mt-0">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-ok shadow-[0_0_0_4px_color-mix(in_srgb,var(--ok)_15%,transparent)]" />
              {status}
            </p>
          )}
          <h1 id="hero-title" className="t-hero mt-4 mb-0 d:mt-6">
            {words(headline.before).map((w, k) => (
              <Fragment key={`b${k}`}>
                <span className="wd" style={step()}>
                  {w}
                </span>{' '}
              </Fragment>
            ))}
            {headline.highlight && (
              <span className="wd grad-text" style={step()}>
                {headline.highlight}
                {glued}
              </span>
            )}
            {/^\s/.test(rest) ? ' ' : ''}
            {words(rest).map((w, k) => (
              <Fragment key={`a${k}`}>
                {k > 0 && ' '}
                <span className="wd" style={step()}>
                  {w}
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="wd t-body-lg mt-4 mb-0 max-w-[34em] text-text-2 d:mt-6" style={at(0.45)}>
            {pick(profile.intro)}
          </p>
          {stack.length > 0 && (
            <div className="wd t-meta mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13px]" style={at(0.5)}>
              <span className="text-text-3">{pick(ui.hero.stackLabel)}</span>
              <ul className="m-0 flex list-none flex-wrap gap-x-2 gap-y-1 p-0 text-text-2">
                {stack.map((s, k) => (
                  <li key={s} className="flex gap-2">
                    {s}
                    {k < stack.length - 1 && (
                      <span aria-hidden="true" className="text-text-3">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="wd mt-6 flex flex-wrap gap-3 d:mt-8" style={at(0.6)}>
            <a href="#work" className="btn btn-primary">
              {pick(ui.buttons.viewWork)}
            </a>
            {email && (
              <a href={`mailto:${email}`} className="btn btn-secondary glass">
                {pick(ui.buttons.emailMe)}
              </a>
            )}
          </div>
        </div>
        <Portrait />
      </section>

      {profile.metrics.length > 0 && (
        <section aria-label={pick(ui.hero.metricsLabel)} className="container-x">
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 d:grid-cols-3">
            {profile.metrics.map((m, k) => (
              <Reveal as="li" key={k} className="glass lift rounded-[18px] px-7 py-[26px]">
                <p className="t-metric m-0 text-accent">{pick(m.value)}</p>
                <p className="mt-2 mb-0 text-sm leading-[1.55] text-text-2">{pick(m.label)}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
