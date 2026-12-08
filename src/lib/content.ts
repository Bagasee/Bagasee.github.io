import profileJson from '../../content/profile.json'
import experienceJson from '../../content/experience.json'
import projectsJson from '../../content/projects.json'
import skillsJson from '../../content/skills.json'
import educationJson from '../../content/education.json'
import uiJson from '../../content/ui.json'

export type Lang = 'en' | 'id'

/** A translatable value. Plain strings are shown as-is in both languages. */
export type Localized<T = string> = T | { en: T; id?: T }

export interface Metric {
  value: Localized
  label: Localized
}

export interface Fact {
  key: string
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
  /** Kept as content; not shown in the v2 layout. */
  statement: Localized
  /** Kept as content; not shown in the v2 layout. */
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
  /** One-paragraph summary shown on the experience card. */
  summary?: Localized
  /** Detailed bullet points. Kept as content; the v2 card shows the summary. */
  points: Localized[]
}

/** How a featured project's evidence is framed when shown. */
export type PanelType = 'browser' | 'phone' | 'diagram'

export interface Panel {
  type: PanelType
  /** diagram: source boxes, the engine in between, and the target */
  sources?: string[]
  via?: string
  target?: string
  /** Test-drive flow steps. Kept as content; not shown in the current design. */
  steps?: Localized[]
}

export interface Project {
  slug: string
  title: string
  /** Short name used in the project list, e.g. "Ford & Baic + CRM". Falls back to title. */
  shortTitle?: string
  context?: string
  featured: boolean
  order: number
  summary: Localized
  role?: Localized
  status?: Localized
  tech: string[]
  demoUrl?: string
  repoUrl?: string
  image?: string
  panel?: Panel
}

export interface SkillGroup {
  title: Localized
  items: Localized
}

export interface Skills {
  groups: SkillGroup[]
  beyondCode: Localized
}

export interface Education {
  period: Localized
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

/** Empty strings and `[...]` values are placeholders the owner still has to fill in. */
export const isPlaceholder = (value: string | undefined | null): boolean =>
  !value || value.trim() === '' || /^\s*\[.*\]\s*$/.test(value)

/** A URL that is safe to render as a link (non-empty and not a placeholder). */
export const usableUrl = (value: string | undefined | null): string | null =>
  isPlaceholder(value) ? null : (value as string).trim()

export const isExternal = (href: string): boolean => /^https?:\/\//.test(href)

/** Hostname shown in a browser frame, e.g. "www.example.co.id" -> "example.co.id". */
export const hostOf = (url: string | null): string | null => {
  if (!url) return null
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

/** Two-digit index used for project and section numbers. */
export const pad2 = (n: number): string => String(n).padStart(2, '0')
