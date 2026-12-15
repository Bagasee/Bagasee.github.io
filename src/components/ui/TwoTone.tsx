import { useT } from '../../lib/i18n'
import type { Localized } from '../../lib/content'

/** A title whose last words take the accent colour, as in "Selected Projects". */
export function TwoTone({ title, accent }: { title: Localized; accent: Localized }) {
  const { pick } = useT()
  return (
    <>
      {pick(title)} <span className="text-accent">{pick(accent)}</span>
    </>
  )
}
