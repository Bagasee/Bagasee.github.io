import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { profile, ui, usableUrl } from '../lib/content'
import type { Section } from '../pages/routes'
import { useT } from '../lib/i18n'
import { useTheme } from '../lib/theme'
import { MenuIcon, MoonIcon, SunIcon } from './ui/Icons'

const links = [
  { id: 'work', label: ui.nav.work },
  { id: 'experience', label: ui.nav.experience },
  { id: 'toolkit', label: ui.nav.toolkit },
  { id: 'contact', label: ui.nav.contact },
] as const

/** `EN / ID` in mono; the active one is bold and bright. */
export function LanguageToggle() {
  const { lang, setLang, pick } = useT()
  return (
    <div role="group" aria-label={pick(ui.nav.language)} className="t-meta flex items-center text-text-3">
      {(['en', 'id'] as const).map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true">
              /
            </span>
          )}
          <button type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)} className={`hit px-[7px] leading-[normal] hover:text-on ${lang === code ? 'font-bold text-on' : ''}`}>
            {code.toUpperCase()}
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

/** The letters of the logo; the slash is yellow everywhere (`--logo-slash`). */
export function LogoMark() {
  return (
    <>
      BAGAS<span className="text-[var(--logo-slash)]">/</span>SN
    </>
  )
}

/** Text logo `BAGAS/SN`, the one uppercase element (DESIGN.md v2 4.2). */
export function Logo({ href = '#top' }: { href?: string }) {
  const { pick } = useT()
  return (
    <a href={href} className="hit min-w-11 text-[16px] leading-[normal] font-extrabold [font-stretch:125%] d:text-[18px]">
      <span className="sr-only">{pick(ui.nav.home)}</span>
      <span aria-hidden="true">
        <LogoMark />
      </span>
    </a>
  )
}

/**
 * Where the navbar is on the home page: `top` = at the top of the hero, `hero` = scrolled but
 * still over it, `page` = past it. Other pages have no hero and are always `page`.
 */
function useNavZone(onHome: boolean): 'top' | 'hero' | 'page' {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener('scroll', cb, { passive: true })
      window.addEventListener('resize', cb)
      return () => {
        window.removeEventListener('scroll', cb)
        window.removeEventListener('resize', cb)
      }
    },
    () => {
      if (!onHome) return 'page'
      if (window.scrollY < 16) return 'top'
      const hero = document.getElementById('hero')
      return hero && hero.getBoundingClientRect().bottom > 48 ? 'hero' : 'page'
    },
    () => (onHome ? 'top' : 'page'),
  )
}

/**
 * Each link opens its own page; the logo opens the home page. The page in `current`
 * (null on home) is marked with the accent line; 'other' is a page without a link, such as the 404.
 */
export function Nav({ current = null }: { current?: Section | 'other' | null }) {
  const { pick } = useT()
  const onHome = current === null
  const zone = useNavZone(onHome)
  const atTop = zone === 'top'
  const [open, setOpen] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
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
    <header
      className={`container-x z-30 top-[11px] d:top-[23px] ${onHome ? 'fixed inset-x-0' : 'sticky mt-[11px] d:mt-[23px]'} ${zone === 'page' ? '' : 'studio'}`}
    >
      <a href="#main" className="sr-only-focusable absolute top-2 left-4 z-50 rounded-lg bg-on px-4 py-3 text-sm font-semibold text-bg">
        {pick(ui.meta.skip)}
      </a>
      {/* The panel reaches past the container, so the logo and the CV button stay on the page grid.
          At the top of the hero only the panel is hidden; nothing inside moves or resizes. */}
      <div className="relative -mx-2.5 flex items-center justify-between gap-3 px-2.5 py-[7px] d:-mx-4 d:px-4">
        <span aria-hidden="true" className={`glass absolute inset-0 -z-10 rounded-full transition-opacity duration-300 ${atTop ? 'opacity-0' : ''}`} />
        <Logo href={onHome ? '#top' : '/'} />

        <nav aria-label={pick(ui.nav.label)} className="hidden items-center gap-[34px] text-[14px] leading-[normal] font-medium d:flex">
          {links.map((l) => (
            <a key={l.id} href={`/${l.id}`} className="hit" aria-current={current === l.id ? 'page' : undefined}>
              <span className="nav-link" data-on={current === l.id}>
                {pick(l.label)}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 d:gap-[7px]">
          {/* the negative margin keeps the links centred as if the theme button were not there */}
          <div className="hidden items-center d:-ml-11 d:flex">
            <ThemeToggle />
            <LanguageToggle />
          </div>
          {cv && (
            <a
              href={cv}
              aria-label={pick(ui.nav.cvLabel)}
              className="nav-round hero-pill bg-on text-[12px] leading-[normal] font-extrabold text-[var(--solid-ink)] d:size-[52px] d:text-[13px]"
            >
              {pick(ui.nav.cv)}
            </a>
          )}
          <button
            ref={buttonRef}
            type="button"
            className={`nav-round border border-[var(--glass-border)] d:hidden ${zone === 'page' ? '' : 'bg-[var(--hero-menu)]'}`}
            aria-label={pick(open ? ui.nav.menuClose : ui.nav.menu)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={sheetRef} hidden={!open} className="glass absolute inset-x-0 top-[calc(100%+8px)] rounded-2xl px-4 py-2 d:hidden">
        <nav aria-label={pick(ui.nav.label)} className="flex flex-col">
          {links.map((l) => (
            <a
              key={l.id}
              href={`/${l.id}`}
              onClick={() => setOpen(false)}
              aria-current={current === l.id ? 'page' : undefined}
              className="t-h3 flex min-h-14 items-center justify-between border-b border-line"
            >
              {pick(l.label)}
              {current === l.id && <span aria-hidden="true" className="h-0.5 w-4 bg-accent" />}
            </a>
          ))}
        </nav>
        <div className="-mx-[7px] flex items-center justify-between py-1.5">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
