import { Fragment, useState, type CSSProperties } from 'react'
import { isPlaceholder, profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { useJakartaClock } from '../lib/useClock'
import { useTilt } from '../lib/useTilt'
import { Reveal } from './ui/Reveal'

const at = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` })

/** Splits a phrase into words so each can arrive on its own (DESIGN.md v2 section 8). */
const words = (text: string) => text.split(/\s+/).filter(Boolean)

function Photo() {
  const { pick } = useT()
  const [failed, setFailed] = useState(false)
  const photo = isPlaceholder(profile.photo) || failed ? null : profile.photo
  if (!photo) {
    // Initials in the glass frame until a real photo exists (section 11)
    return (
      <div role="img" aria-label={pick(ui.hero.photoAlt)} className="flex h-full items-center justify-center text-5xl font-extrabold text-text-2 [font-stretch:125%]">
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
      fetchPriority="high"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-[center_30%]"
    />
  )
}

/** Glass ID card: live WIB clock, portrait, two facts. Tilts toward the cursor on desktop. */
function IdCard() {
  const { pick, real } = useT()
  const clock = useJakartaClock()
  const tiltRef = useTilt<HTMLDivElement>()
  const facts = profile.facts.filter((f) => f.key === 'now' || f.key === 'location').filter((f) => real(f.title))
  const role = real(profile.role)

  return (
    <div className="wd w-full [perspective:1000px]" style={at(0.3)}>
      <div ref={tiltRef} className="glass tilt relative overflow-hidden rounded-3xl p-[22px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 30%), color-mix(in srgb, var(--accent-fill) 20%, transparent), transparent 45%)' }}
        />
        <div className="t-meta-sm relative flex justify-between text-text-3">
          <span>{pick(ui.hero.cardLabel)}</span>
          {clock && (
            <span>
              <span className="sr-only">{pick(ui.hero.clockLabel)}: </span>
              {clock} {pick(ui.hero.timezone)}
            </span>
          )}
        </div>
        <div className="relative mt-[18px] h-[300px] overflow-hidden rounded-2xl" style={{ background: 'linear-gradient(180deg, var(--surface-1), var(--surface-2))' }}>
          <Photo />
          <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 45%, color-mix(in srgb, var(--bg) 70%, transparent) 70%, color-mix(in srgb, var(--bg) 94%, transparent))' }} />
          <div className="absolute right-4 bottom-3.5 left-4 flex items-end justify-between gap-3">
            <div>
              <p className="m-0 text-xl font-bold [font-stretch:112%]">{profile.name}</p>
              {role && <p className="m-0 mt-0.5 text-[13px] text-text-2">{role}</p>}
            </div>
            <span aria-hidden="true" className="mb-1.5 h-0.5 w-4 shrink-0 bg-accent" />
          </div>
        </div>
        {facts.length > 0 && (
          <dl className="relative m-0 mt-4 grid grid-cols-2 gap-3 text-[13px]">
            {facts.map((f) => (
              <div key={f.key}>
                <dt className="t-meta-sm text-text-3">{pick(f.label)}</dt>
                <dd className="m-0 mt-1">{pick(f.title)}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  )
}

export function Hero() {
  const { pick, real } = useT()
  const headline = pick(profile.headline)
  const status = real(profile.status)
  const email = isPlaceholder(profile.contact.email) ? null : profile.contact.email
  let i = 0
  const step = () => at(0.05 + 0.05 * i++)

  return (
    <>
      <section aria-labelledby="hero-title" className="container-x grid grid-cols-1 items-end gap-14 pt-16 d:grid-cols-[minmax(0,1fr)_380px] d:pt-[120px]">
        <div>
          {status && (
            <p className="wd t-meta m-0 flex items-center gap-3.5 text-[13px] text-text-2">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-ok shadow-[0_0_0_4px_color-mix(in_srgb,var(--ok)_15%,transparent)]" />
              {status}
            </p>
          )}
          <h1 id="hero-title" className="t-display mt-7 mb-0">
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
              </span>
            )}
            {/^\s/.test(headline.after) ? ' ' : ''}
            {words(headline.after).map((w, k) => (
              <Fragment key={`a${k}`}>
                {k > 0 && ' '}
                <span className="wd" style={step()}>
                  {w}
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="wd t-body-lg mt-[30px] mb-0 max-w-[560px] text-text-2" style={at(0.5)}>
            {pick(profile.intro)}
          </p>
          <div className="wd mt-[34px] flex flex-wrap gap-3" style={at(0.6)}>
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
        <IdCard />
      </section>

      {profile.metrics.length > 0 && (
        <section aria-label={pick(ui.hero.metricsLabel)} className="container-x mt-24">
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
