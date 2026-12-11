import { caseStudies, isPlaceholder, type Localized, profile, type Project, ui } from '../lib/content'
import { pickLang } from '../lib/pick'

export const SITE = 'https://bagasee.github.io'

/** A top-level page; also the Nav item marked as current. */
export type Section = 'work' | 'experience' | 'toolkit' | 'contact'

export type PageRoute =
  | { kind: 'work' }
  | { kind: 'case'; project: Project }
  | { kind: 'experience' }
  | { kind: 'toolkit' }
  | { kind: 'contact' }
  | { kind: 'missing' }

const sectionPages = ['experience', 'toolkit', 'contact'] as const

/** Every URL that is prerendered at build time. */
export const pagePaths = ['/work', ...caseStudies.map((p) => `/work/${p.slug}`), ...sectionPages.map((s) => `/${s}`)]

export function resolveRoute(pathname: string): PageRoute {
  const path = pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  if (path === '/work') return { kind: 'work' }
  const section = sectionPages.find((s) => path === `/${s}`)
  if (section) return { kind: section }
  const slug = /^\/work\/([^/]+)$/.exec(path)?.[1]
  const project = slug ? caseStudies.find((p) => p.slug === decodeURIComponent(slug)) : undefined
  return project ? { kind: 'case', project } : { kind: 'missing' }
}

/** Which Nav item a route belongs to. */
export function sectionOf(route: PageRoute): Section | null {
  if (route.kind === 'missing') return null
  return route.kind === 'case' ? 'work' : route.kind
}

export interface PageMeta {
  title: string
  description: string
  url: string
  image: string
  imageAlt: string
}

const en = (v: Localized | undefined) => pickLang<string>(v, 'en')

/** English meta for the prerendered HTML (the page language switches on the client). */
export function metaFor(pathname: string): PageMeta {
  const route = resolveRoute(pathname)
  const base = { image: `${SITE}/og-image.png`, imageAlt: 'Bagas Setya Nugraha · Software Engineer' }
  switch (route.kind) {
    case 'case': {
      const p = route.project
      const cover = isPlaceholder(p.cover) ? null : p.cover
      return {
        title: `${en(p.title)} · ${en(ui.work.metaSuffix)}`,
        description: en(p.summary),
        url: `${SITE}/work/${p.slug}`,
        image: cover ? `${SITE}${cover}` : base.image,
        imageAlt: en(p.title),
      }
    }
    case 'experience':
      return { ...base, title: en(ui.pages.experience.meta), description: en(ui.pages.experience.intro), url: `${SITE}/experience` }
    case 'toolkit':
      return { ...base, title: en(ui.pages.toolkit.meta), description: en(ui.pages.toolkit.intro), url: `${SITE}/toolkit` }
    case 'contact':
      return { ...base, title: en(ui.pages.contact.meta), description: `${en(profile.contact.title)} ${en(profile.contact.text)}`.trim(), url: `${SITE}/contact` }
    default:
      return { ...base, title: en(ui.work.metaIndex), description: en(ui.work.intro), url: `${SITE}/work` }
  }
}
