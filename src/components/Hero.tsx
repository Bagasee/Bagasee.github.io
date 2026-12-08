import { useState, type CSSProperties } from 'react'
import { isPlaceholder, profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'

// Load order: identity, H1, intro, buttons; 60ms apart (DESIGN.md 10).
const step = (i: number): CSSProperties => ({ animationDelay: `${i * 60}ms` })

function Avatar() {
  const { pick } = useT()
  const [failed, setFailed] = useState(false)
  const photo = isPlaceholder(profile.photo) || failed ? null : profile.photo
  if (photo) {
    return (
      <img
        src={photo}
        alt={pick(ui.hero.photoAlt)}
        width={64}
        height={64}
        fetchPriority="high"
        decoding="async"
        onError={() => setFailed(true)}
        className="size-16 shrink-0 rounded-full bg-surface-2 object-cover"
      />
    )
  }
  // Initials until a real photo exists (DESIGN.md 9.1, 12)
  return (
    <div role="img" aria-label={pick(ui.hero.photoAlt)} className="t-ui flex size-16 shrink-0 items-center justify-center rounded-full bg-surface-2 text-text-2">
      BS
    </div>
  )
}

export function Hero() {
  const { pick, real } = useT()
  const headline = pick(profile.headline)
  const status = real(profile.status)
  const email = isPlaceholder(profile.contact.email) ? null : profile.contact.email

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="lamp" />

      <div className="container-x relative grid grid-cols-1 gap-x-6 pt-12 pb-28 sm:pt-16 lg:grid-cols-12 lg:pt-24 lg:pb-40">
        <div className="lg:col-span-8">
          <div className="rise flex flex-wrap items-center gap-x-4 gap-y-3" style={step(0)}>
            <Avatar />
            <div className="flex flex-col gap-0.5">
              <span className="t-ui font-semibold">{profile.name}</span>
              <span className="t-meta text-text-3">{profile.location}</span>
              {status && (
                <span className="t-meta flex items-center gap-2 text-text-2">
                  <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
                  {status}
                </span>
              )}
            </div>
          </div>

          <h1 id="hero-title" className="rise t-display mt-10 mb-0 lg:mt-12" style={step(1)}>
            {headline.before}
            <span className="text-accent">{headline.highlight}</span>
            {headline.after}
          </h1>

          <p className="rise t-body-lg measure mt-7 mb-0 text-text-2" style={step(2)}>
            {pick(profile.intro)}
          </p>

          <div className="rise mt-9 flex flex-wrap gap-3" style={step(3)}>
            <a href="#work" className="btn btn-primary">
              {pick(ui.buttons.viewWork)}
            </a>
            {email && (
              <a href={`mailto:${email}`} className="btn btn-secondary">
                {pick(ui.buttons.emailMe)}
              </a>
            )}
          </div>
        </div>

        {profile.metrics.length > 0 && (
          <ul
            aria-label={pick(ui.hero.metricsLabel)}
            className="rise m-0 mt-14 list-none p-0 lg:col-span-3 lg:col-start-10 lg:mt-0 lg:self-end"
            style={step(4)}
          >
            {profile.metrics.map((m, i) => (
              <li key={i} className="flex items-baseline gap-4 border-t border-line py-4 first:border-t-0 lg:block lg:first:pt-0">
                <span className="t-h3 block min-w-[3.6em] text-accent tabular-nums lg:min-w-0">{pick(m.value)}</span>
                <span className="t-meta mt-1 block text-text-2">{pick(m.label)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
