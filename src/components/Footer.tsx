import { profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { SmartLink } from './ui/SmartLink'

const SITE_SOURCE = 'https://github.com/bagasee/bagasee.github.io'

export function Footer() {
  const { pick } = useT()
  return (
    <footer className="border-t border-line">
      <div className="container-x t-meta flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-text-3">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="flex flex-wrap items-center gap-x-6">
          <SmartLink href={SITE_SOURCE} className="hit">
            <span className="quiet-link">{pick(ui.buttons.sourceOfSite)}</span>
          </SmartLink>
          <a href="#top" className="hit">
            <span className="quiet-link">{pick(ui.buttons.backToTop)}</span>
          </a>
        </span>
      </div>
    </footer>
  )
}
