import { profile, ui } from '../../lib/content'
import { useT } from '../../lib/i18n'
import { useJakartaClock } from '../../lib/useClock'

/** City + live WIB time, e.g. "Tangerang Selatan · 16:33 WIB". */
export function Whereabouts() {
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
