import { caseStudies, type Experience, experience, experienceSlug, isPlaceholder, type Localized, profile, type Project, ui } from '../lib/content'
import { pickLang } from '../lib/pick'

export const SITE = 'https://bagasee.github.io'

/** A top-level page; also the Nav item marked as current. */
export type Section = 'work' | 'experience' | 'toolkit' | 'contact'

export type PageRoute =
  | { kind: 'work' }
  | { kind: 'case'; project: Project }
  | { kind: 'experience' }
  | { kind: 'job'; job: Experience }
  | { kind: 'toolkit' }
  | { kind: 'contact' }
  | { kind: 'missing' }

const sectionPages = ['experience', 'toolkit', 'contact'] as const

/** Every URL that is prerendered at build time. */
export const pagePaths = [
  '/work',
  ...caseStudies.map((p) => `/work/${p.slug}`),
  ...sectionPages.map((s) => `/${s}`),
  ...experience.map((job) => `/experience/${experienceSlug(job)}`),
]

export function resolveRoute(pathname: string): PageRoute {
  const path = pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  if (path === '/work') return { kind: 'work' }
  const section = sectionPages.find((s) => path === `/${s}`)
  if (section) return { kind: section }
  const [, base, raw] = /^\/(work|experience)\/([^/]+)$/.exec(path) ?? []
  const slug = raw ? decodeURIComponent(raw) : null
  if (base === 'experience') {
    const job = experience.find((j) => experienceSlug(j) === slug)
    return job ? { kind: 'job', job } : { kind: 'missing' }
  }
  const project = slug ? caseStudies.find((p) => p.slug === slug) : undefined
  return project ? { kind: 'case', project } : { kind: 'missing' }
}

/** Which Nav item a route belongs to. */
export function sectionOf(route: PageRoute): Section | null {
  switch (route.kind) {
    case 'missing':
      return null
    case 'case':
      return 'work'
    case 'job':
      return 'experience'
    default:
      return route.kind
  }
}

export interface PageMeta {
  title: string
  description: string
  url: string
  image: string
  imageAlt: string
}

const en = (v: Localized | undefined | null) => pickLang<string>(v ?? undefined, 'en')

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
    case 'job': {
      const job = route.job
      const first = (job.evidence ?? []).find((e) => !isPlaceholder(e.image))?.image
      return {
        title: `${job.role}, ${job.company} · ${en(ui.pages.experience.meta)}`,
        description: en(job.summary) || `${job.role} at ${job.company}, ${en(job.period)}.`,
        url: `${SITE}/experience/${experienceSlug(job)}`,
        image: first ? `${SITE}${first}` : base.image,
        imageAlt: `${job.role}, ${job.company}`,
      }
    }
    case 'experience':
      return { ...base, title: en(ui.pages.experience.meta), description: en(ui.pages.experience.intro), url: `${SITE}/experience` }
    case 'toolkit':
      return { ...base, title: en(ui.pages.toolkit.meta), description: en(ui.pages.toolkit.intro), url: `${SITE}/toolkit` }
    case 'contact':
      return { ...base, title: en(ui.pages.contact.meta), description: `${en(profile.contact.title)} ${en(profile.contact.titleAccent)} ${en(profile.contact.text)}`.trim(), url: `${SITE}/contact` }
    default:
      return { ...base, title: en(ui.work.metaIndex), description: en(ui.work.intro), url: `${SITE}/work` }
  }
}
