import { ArrowUp } from 'lucide-react'
import { profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'

export function Footer() {
  const { pick } = useT()
  return (
    <footer className="border-t border-ol">
      <div className="container-x mono flex flex-wrap justify-between gap-3 py-7 text-xs text-ol2">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top" className="lnk inline-flex items-center gap-1.5">
          {pick(ui.buttons.backToTop)}
          <ArrowUp size={14} strokeWidth={2} aria-hidden />
        </a>
      </div>
    </footer>
  )
}
