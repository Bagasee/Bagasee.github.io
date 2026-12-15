import { profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { LogoMark } from './Nav'

export function Footer() {
  const { pick } = useT()
  return (
    <footer className="container-x t-meta flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-5 text-text-3">
      <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span aria-hidden="true" className="font-sans text-[14px] font-extrabold text-on [font-stretch:125%]">
          <LogoMark />
        </span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a href="#top" className="hit">
        <span className="nav-link">{pick(ui.buttons.backToTop)}</span>
      </a>
    </footer>
  )
}
