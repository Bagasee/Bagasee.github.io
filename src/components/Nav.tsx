import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { useTheme } from '../lib/theme'

const links = [
  { href: '#work', label: ui.nav.work },
  { href: '#experience', label: ui.nav.experience },
  { href: '#toolkit', label: ui.nav.toolkit },
  { href: '#contact', label: ui.nav.contact },
] as const

export function LanguageToggle() {
  const { lang, setLang, pick } = useT()
  return (
    <div role="group" aria-label={pick(ui.nav.language)} className="flex rounded-lg border border-ol bg-low p-[3px]">
      {(['en', 'id'] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`mono cursor-pointer rounded-md px-2.5 py-1.5 text-xs leading-4 uppercase transition-colors ${
            lang === code ? 'seg-on' : 'text-var hover:text-on'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { pick } = useT()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={pick(isDark ? ui.nav.themeToLight : ui.nav.themeToDark)}
      className="btn flex size-10 cursor-pointer items-center justify-center rounded-lg border border-ol bg-low text-acc"
    >
      {isDark ? <Sun size={18} strokeWidth={1.8} aria-hidden /> : <Moon size={18} strokeWidth={1.8} aria-hidden />}
    </button>
  )
}

export function Logo() {
  const { pick } = useT()
  return (
    <a href="#top" aria-label={pick(ui.nav.home)} className="flex items-center gap-2.5 font-display text-lg font-semibold text-on">
      <span aria-hidden className="logo-mark mono flex size-8 items-center justify-center rounded-[9px] text-[13px] font-bold">
        B/
      </span>
      <span aria-hidden className="hidden whitespace-nowrap min-[400px]:inline">{profile.shortName}</span>
    </a>
  )
}

export function Nav() {
  const { pick } = useT()
  const [open, setOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Close the drawer on Escape, on resize to desktop, and move focus into it when opened.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const mql = window.matchMedia('(min-width: 821px)')
    const onChange = () => mql.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mql.addEventListener('change', onChange)
    drawerRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      mql.removeEventListener('change', onChange)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-ol bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] backdrop-blur-[14px] backdrop-saturate-[1.4]">
      <a href="#main" className="sr-only-focusable absolute left-4 top-3 z-50 rounded-lg bg-on px-4 py-2 text-sm font-semibold text-bg">
        {pick(ui.meta.skip)}
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label={pick(ui.nav.label)} className="hidden gap-8 text-sm font-semibold md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="lnk text-var">
              {pick(l.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={profile.contact.cv}
            target="_blank"
            rel="noopener"
            className="btn hidden items-center gap-2 rounded-lg bg-on px-4 py-2.5 text-sm font-semibold text-bg md:flex"
          >
            <Download size={16} strokeWidth={2} aria-hidden />
            {pick(ui.nav.resume)}
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="btn flex size-10 cursor-pointer items-center justify-center rounded-lg border border-ol bg-low text-on md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={pick(open ? ui.nav.menuClose : ui.nav.menuOpen)}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} strokeWidth={1.8} aria-hidden /> : <Menu size={18} strokeWidth={1.8} aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={drawerRef}
        hidden={!open}
        className="absolute inset-x-0 top-full border-t border-b border-ol bg-bg shadow-[0_24px_48px_-24px_var(--sh)] md:hidden"
      >
        <nav aria-label={pick(ui.nav.label)} className="container-x flex flex-col py-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="lnk border-b border-ol py-3.5 font-display text-lg font-semibold text-on last:border-b-0"
            >
              {pick(l.label)}
            </a>
          ))}
          <a
            href={profile.contact.cv}
            target="_blank"
            rel="noopener"
            onClick={() => setOpen(false)}
            className="btn mt-3 mb-2 flex items-center justify-center gap-2 rounded-lg bg-on px-4 py-3 text-sm font-semibold text-bg"
          >
            <Download size={16} strokeWidth={2} aria-hidden />
            {pick(ui.nav.resume)}
          </a>
        </nav>
      </div>
    </header>
  )
}
