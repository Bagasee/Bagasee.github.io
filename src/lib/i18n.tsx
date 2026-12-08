import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { isPlaceholder, type Lang, type Localized } from './content'
import { pickLang } from './pick'

const STORAGE_KEY = 'lang'

function readInitialLang(): Lang {
  // Prerendered pages are always English, whatever the build machine's locale is.
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'id') return saved
  } catch {
    /* storage unavailable */
  }
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('id')) return 'id'
  return 'en'
}

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  pick: <T = string>(field: Localized<T> | undefined | null) => T
  /** pick, but returns null for empty and [placeholder] values (DESIGN.md 12) */
  real: (field: Localized | undefined | null) => string | null
  /** pick + simple `{name}` interpolation */
  fmt: (field: Localized | undefined, vars: Record<string, string | number>) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const value = useMemo<LanguageContextValue>(() => {
    const pick = <T,>(field: Localized<T> | undefined | null) => pickLang<T>(field, lang)
    const fmt = (field: Localized | undefined, vars: Record<string, string | number>) =>
      pickLang<string>(field, lang).replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''))
    const real = (field: Localized | undefined | null) => {
      const value = pickLang<string>(field, lang)
      return isPlaceholder(value) ? null : value
    }
    return { lang, setLang, pick, real, fmt }
  }, [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useT(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useT must be used inside <LanguageProvider>')
  return ctx
}
