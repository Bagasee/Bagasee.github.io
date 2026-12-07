import profileJson from '../../content/profile.json'
import experienceJson from '../../content/experience.json'
import projectsJson from '../../content/projects.json'
import skillsJson from '../../content/skills.json'
import educationJson from '../../content/education.json'
import uiJson from '../../content/ui.json'

export type Lang = 'en' | 'id'

/** A translatable value. Plain strings are shown as-is in both languages. */
export type Localized<T = string> = T | { en: T; id?: T }

export type Accent = 'amber' | 'tangerine' | 'coral' | 'sky' | 'mint'

export interface Metric {
  value: string
  accent: Accent
  label: Localized
}

export interface Fact {
  key: string
  accent: Accent
  label: Localized
  title: Localized
  sub: Localized
}

export interface Headline {
  before: string
  highlight: string
  after: string
}

export interface Profile {
  name: string
  shortName: string
  role: Localized
  location: string
  status: Localized
  photo: string
  headline: { en: Headline; id?: Headline }
  intro: Localized
  metrics: Metric[]
  aboutTitle: Localized
  about: Localized[]
  facts: Fact[]
  contact: {
    title: Localized
    text: Localized
    email: string
    github: string
    linkedin: string
    cv: string
  }
}

export interface Experience {
  company: string
  companyNote: Localized
  role: string
  period: Localized
  current: boolean
  points: Localized[]
}

export type PanelType = 'flow' | 'pipeline' | 'placeholder'

export interface Panel {
  type: PanelType
  title?: string
  badge?: string
  label?: string
  device?: string
  steps?: Localized[]
  sources?: string[]
  via?: string
  target?: string
}

export interface Project {
  slug: string
  title: string
  context?: string
  featured: boolean
  order: number
  accent: Accent
  summary: Localized
  role?: Localized
  tech: string[]
  demoUrl?: string
  repoUrl?: string
  image?: string
  panel?: Panel
}

export interface SkillGroup {
  icon: string
  accent: Accent
  title: Localized
  items: Localized
}

export interface Skills {
  marquee: string[]
  groups: SkillGroup[]
  beyondCode: Localized[]
}

export interface Education {
  period: Localized
  accent: Accent
  title: string
  desc: Localized
}

export const profile = profileJson as Profile
export const experience = experienceJson as Experience[]
export const projects = (projectsJson as Project[]).slice().sort((a, b) => a.order - b.order)
export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)
export const skills = skillsJson as Skills
export const education = educationJson as Education[]
export const ui = uiJson

/** CSS variable for each accent name. Components never use raw colours. */
export const accentVar: Record<Accent, string> = {
  amber: 'var(--acc)',
  tangerine: 'var(--tan)',
  coral: 'var(--cor)',
  sky: 'var(--sky)',
  mint: 'var(--mint)',
}

export const accentOf = (a: string | undefined): string =>
  accentVar[(a as Accent) ?? 'amber'] ?? accentVar.amber

/** `[...]` values are placeholders the owner still has to fill in. */
export const isPlaceholder = (value: string | undefined | null): boolean =>
  !value || /^\s*\[.*\]\s*$/.test(value)

/** A URL that is safe to render as a link (non-empty and not a placeholder). */
export const usableUrl = (value: string | undefined | null): string | null =>
  isPlaceholder(value) ? null : (value as string).trim()

/** Case-study link. Detail pages are out of scope for now, so it points at #work. */
export const caseStudyHref = (project: Project): string => {
  void project
  return '#work'
}

export const isExternal = (href: string): boolean => /^https?:\/\//.test(href)
