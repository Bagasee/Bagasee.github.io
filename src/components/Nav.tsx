import { useEffect, useRef, useState } from 'react'
import { profile, ui, usableUrl } from '../lib/content'
import { useActiveSection } from '../lib/hooks'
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
const noSections: string[] = []

/** `EN / ID` in mono; the active one is bright with an amber line under it. */
export function LanguageToggle() {
  const { lang, setLang, pick } = useT()
  return (
    <div role="group" aria-label={pick(ui.nav.language)} className="t-meta flex items-center">
      {(['en', 'id'] as const).map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="text-text-3">
              /
            </span>
          )}
          <button type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)} className="hit min-w-9 justify-center px-1 sm:min-w-10">
            <span className={`nav-link ${lang === code ? '' : 'text-text-3'}`} data-on={lang === code}>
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

/** Text logo `BAGAS/SN`, the one uppercase element (DESIGN.md v2 4.2). */
export function Logo({ href = '#top' }: { href?: string }) {
  const { pick } = useT()
  return (
    <a href={href} className="hit min-w-11 text-[17px] font-extrabold tracking-[-0.3px] [font-stretch:125%]">
      <span className="sr-only">{pick(ui.nav.home)}</span>
      <span aria-hidden="true">
        BAGAS<span className="text-accent">/</span>SN
      </span>
    </a>
  )
}

/**
 * On the home page the links scroll to sections. On /work pages they lead back to
 * the home sections, "Work" goes to /work and stays marked as the current page.
 */
export function Nav({ page = 'home' }: { page?: 'home' | 'work' }) {
  const { pick } = useT()
  const onHome = page === 'home'
  const hrefOf = (id: string) => (onHome ? `#${id}` : id === 'work' ? '/work' : `/#${id}`)
  const [open, setOpen] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const scrolled = useActiveSection(onHome ? sectionIds : noSections)
  const active = onHome ? scrolled : 'work'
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
    const mql = window.matchMedia('(min-width: 860px)')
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
    <header className="container-x sticky top-4 z-30 mt-4">
      <a href="#main" className="sr-only-focusable absolute top-2 left-4 z-50 rounded-lg bg-on px-4 py-3 text-sm font-semibold text-bg">
        {pick(ui.meta.skip)}
      </a>
      <div className="glass relative flex items-center justify-between gap-3 rounded-2xl py-1.5 pr-1.5 pl-4 d:pr-2 d:pl-5">
        <Logo href={onHome ? '#top' : '/'} />

        <nav aria-label={pick(ui.nav.label)} className="hidden items-center gap-7 text-sm d:flex">
          {links.map((l) => (
            <a key={l.id} href={hrefOf(l.id)} className="hit" aria-current={active === l.id ? 'true' : undefined}>
              <span className="nav-link" data-on={active === l.id}>
                {pick(l.label)}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-2">
          <LanguageToggle />
          <ThemeToggle />
          {cv && (
            <a href={cv} className="btn btn-solid hidden min-h-11 rounded-[10px] px-4 py-2 text-sm sm:inline-flex">
              {pick(ui.nav.resume)}
            </a>
          )}
          <button
            ref={buttonRef}
            type="button"
            className="btn btn-secondary min-h-11 rounded-[10px] px-3 py-2 text-sm d:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {pick(open ? ui.nav.menuClose : ui.nav.menu)}
          </button>
        </div>

      </div>

      <div id="mobile-menu" ref={sheetRef} hidden={!open} className="glass absolute inset-x-0 top-[calc(100%+8px)] rounded-2xl px-4 py-2 d:hidden">
        <nav aria-label={pick(ui.nav.label)} className="flex flex-col">
          {links.map((l) => (
            <a
              key={l.id}
              href={hrefOf(l.id)}
              onClick={() => setOpen(false)}
              aria-current={active === l.id ? 'true' : undefined}
              className="t-h3 flex min-h-14 items-center justify-between border-b border-line last:border-b-0"
            >
              {pick(l.label)}
              {active === l.id && <span aria-hidden="true" className="h-0.5 w-4 bg-accent" />}
            </a>
          ))}
          {cv && (
            <a href={cv} onClick={() => setOpen(false)} className="btn btn-solid my-3 sm:hidden">
              {pick(ui.nav.resume)}
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
