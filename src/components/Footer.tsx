import { profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'

export function Footer() {
  const { pick } = useT()
  return (
    <footer className="container-x t-meta flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-5 text-text-3">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a href="#top" className="hit">
        <span className="nav-link">{pick(ui.buttons.backToTop)}</span>
      </a>
    </footer>
  )
}
