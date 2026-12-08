import { caseStudies, isPlaceholder, type Localized, type Project, ui } from '../lib/content'
import { pickLang } from '../lib/pick'

export const SITE = 'https://bagasee.github.io'

export type WorkRoute = { kind: 'index' } | { kind: 'case'; project: Project } | { kind: 'missing' }

/** Every URL that is prerendered at build time. */
export const workPaths = ['/work', ...caseStudies.map((p) => `/work/${p.slug}`)]

export function resolveWorkRoute(pathname: string): WorkRoute {
  const path = pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  if (path === '/work') return { kind: 'index' }
  const slug = /^\/work\/([^/]+)$/.exec(path)?.[1]
  const project = slug ? caseStudies.find((p) => p.slug === decodeURIComponent(slug)) : undefined
  return project ? { kind: 'case', project } : { kind: 'missing' }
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
  const route = resolveWorkRoute(pathname)
  if (route.kind === 'case') {
    const p = route.project
    const cover = isPlaceholder(p.cover) ? null : p.cover
    return {
      title: `${en(p.title)} · ${en(ui.work.metaSuffix)}`,
      description: en(p.summary),
      url: `${SITE}/work/${p.slug}`,
      image: cover ? `${SITE}${cover}` : `${SITE}/og-image.png`,
      imageAlt: en(p.title),
    }
  }
  return {
    title: en(ui.work.metaIndex),
    description: en(ui.work.intro),
    url: `${SITE}/work`,
    image: `${SITE}/og-image.png`,
    imageAlt: 'Bagas Setya Nugraha · Full-Stack Web Developer',
  }
}

