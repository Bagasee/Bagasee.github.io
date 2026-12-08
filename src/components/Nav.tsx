import { useEffect, useRef, useState } from 'react'
import { profile, ui, usableUrl } from '../lib/content'
import { useActiveSection, useScrolled } from '../lib/hooks'
import { useT } from '../lib/i18n'
import { useTheme } from '../lib/theme'
import { MoonIcon, SunIcon } from './ui/Icons'

const links = [
  { id: 'work', label: ui.nav.work },
  { id: 'experience', label: ui.nav.experience },
  { id: 'toolkit', label: ui.nav.toolkit },
  { id: 'contact', label: ui.nav.contact },
] as const

const sectionIds = links.map((l) => l.id)

export function LanguageToggle() {
  const { lang, setLang, pick } = useT()
  return (
    <div role="group" aria-label={pick(ui.nav.language)} className="t-ui flex items-center">
      {(['en', 'id'] as const).map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="text-text-3">
              /
            </span>
          )}
          <button
            type="button"
            lang={code}
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
            className="hit group min-w-11 justify-center px-1.5"
          >
            <span className={`quiet-link ${lang === code ? '' : 'text-text-3 group-hover:text-text'}`} data-on={lang === code}>
              {code.toUpperCase()}
            </span>
          </button>
        </span>
      ))}
    </div>
  )
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { pick } = useT()
  const isDark = theme === 'dark'
  return (
    <button type="button" onClick={toggle} aria-label={pick(isDark ? ui.nav.themeToLight : ui.nav.themeToDark)} className="icon-btn">
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

export function Logo({ href = '#top' }: { href?: string }) {
  const { pick } = useT()
  return (
    // Name comes from content (sr-only text that starts with the visible name),
    // so it always contains what sighted voice-control users see.
    <a href={href} className="flex min-h-11 min-w-11 items-center gap-3">
      <span className="sr-only">{pick(ui.nav.home)}</span>
      <span aria-hidden="true" className="font-display text-[26px] leading-none font-semibold tracking-[-0.02em] text-text">
        B<span className="text-accent">.</span>
      </span>
      <span aria-hidden="true" className="t-ui hidden whitespace-nowrap text-text sm:inline">
        {profile.name}
      </span>
    </a>
  )
}

export function Nav() {
  const { pick } = useT()
  const [open, setOpen] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(sectionIds)
  const scrolled = useScrolled(8)
  const cv = usableUrl(profile.contact.cv)

  // Sheet: Escape closes and returns focus; widening to desktop closes; focus moves in on open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const mql = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mql.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mql.addEventListener('change', onChange)
    sheetRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      mql.removeEventListener('change', onChange)
    }
  }, [open])

  return (
    <header className="nav-bar sticky top-0 z-30" data-scrolled={scrolled || open}>
      <a href="#main" className="sr-only-focusable t-ui absolute top-2 left-4 z-50 rounded-md bg-text px-4 py-3 text-bg">
        {pick(ui.meta.skip)}
      </a>
      <div className="container-x flex h-[60px] items-center justify-between gap-4">
        <Logo />

        <nav aria-label={pick(ui.nav.label)} className="t-ui hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="hit" aria-current={active === l.id ? 'true' : undefined}>
              <span className="quiet-link" data-on={active === l.id}>
                {pick(l.label)}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageToggle />
          <ThemeToggle />
          {cv && (
            <a href={cv} className="btn btn-secondary hidden lg:inline-flex" style={{ paddingBlock: 8, minHeight: 40 }}>
              {pick(ui.nav.resume)}
            </a>
          )}
          <button
            ref={buttonRef}
            type="button"
            className="btn btn-secondary ml-1 lg:hidden"
            style={{ paddingInline: 14 }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {pick(open ? ui.nav.menuClose : ui.nav.menu)}
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={sheetRef} hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-bg lg:hidden">
        <nav aria-label={pick(ui.nav.label)} className="container-x flex flex-col pt-2 pb-5">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              aria-current={active === l.id ? 'true' : undefined}
              className="t-h3 flex min-h-14 items-center gap-3 border-b border-line text-text last:border-b-0"
            >
              {active === l.id && <span aria-hidden="true" className="tick" />}
              {pick(l.label)}
            </a>
          ))}
          {cv && (
            <a href={cv} onClick={() => setOpen(false)} className="btn btn-secondary mt-4">
              {pick(ui.nav.resume)}
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
