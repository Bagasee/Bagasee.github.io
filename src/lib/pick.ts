import type { Lang, Localized } from './content'

/** Returns field[lang], falls back to `en`, and passes plain strings through. */
export function pickLang<T>(field: Localized<T> | undefined | null, lang: Lang): T {
  if (field === undefined || field === null) return '' as T
  if (typeof field === 'object' && 'en' in (field as object)) {
    const obj = field as { en: T; id?: T }
    const value = obj[lang]
    const empty = value === undefined || value === null || (typeof value === 'string' && value.trim() === '')
    return empty ? obj.en : (value as T)
  }
  return field as T
}
