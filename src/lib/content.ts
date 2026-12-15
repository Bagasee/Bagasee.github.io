import profileJson from '../../content/profile.json'
import experienceJson from '../../content/experience.json'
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
  after?: string | null
}

export interface Profile {
  name: string
  shortName: string
  role: Localized
  location: string
  status: Localized
  hero: {
    line: Localized
    /** Separated with "|", e.g. "FULL STACK | FRONTEND". */
    disciplines: Localized
    /** Right column on desktop, three columns on phones; phones show the `short` texts. */
    education: { label: Localized; items: { title: Localized; sub: Localized }[]; short: Localized }
    experience: { label: Localized; value: Localized; unit: Localized; unitShort: Localized; text: Localized; short: Localized }
    stack: { label: Localized; text: Localized; short: Localized }
  }
  /** Kept as content; not shown since the photo is part of the hero background. */
  photo: string
  /** Kept as content; not shown in the current hero. */
  headline: { en: Headline; id?: Headline }
  /** Kept as content; not shown in the current hero. */
  intro: Localized
  /** Kept as content; not shown in the current hero. */
  stack?: string[]
  /** Kept as content; not shown in the current design. */
  metrics: Metric[]
  /** Kept as content; not shown in the v2 layout. */
  statement: Localized
  /** Kept as content; not shown in the v2 layout. */
  about: Localized[]
  facts: Fact[]
  contact: {
    title: Localized
    /** Last words of the heading, in the accent colour. */
    titleAccent: Localized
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
  /** City or "Remote", shown on the detail page. */
  location?: string | null
  /** One sentence, first line inside the opened card. */
  summary?: Localized
  /** Achievements, listed under the summary. */
  points: Localized[]
  /** Logo chips inside the opened card (same icon slugs as the Stack rail). */
  stack?: LogoItem[] | null
  /** Project slugs. A visible case study links to /work/<slug>; any other project is shown as a plain name. */
  projects?: string[] | null
  /** Address of the detail page, /experience/<slug>. Falls back to the company name in lowercase-dash form. */
  slug?: string | null
  /** Detail page: a longer account of the job. A blank line starts a new paragraph. */
  about?: Localized | null
  /** Detail page: notable pieces of work, each with a short title and a few sentences. */
  highlights?: { title?: Localized; text?: Localized }[] | null
  /** Detail page: screenshots, documents or photos that back the work up. */
  evidence?: { image: string; caption?: Localized; group?: Localized }[] | null
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, ' ')
    .trim()
    .replace(/[\s_-]+/g, '-')

/** The /experience/<slug> address of a position. */
export const experienceSlug = (job: Experience) => job.slug?.trim() || slugify(job.company)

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

export type ProjectStatus = 'live' | 'demo' | 'internal' | 'coming-soon'

/**
 * One project = one file, content/projects/<slug>.md (YAML frontmatter only),
 * edited through the Projects collection in Pages CMS. Schema: CASESTUDY.md section 3.
 * Empty values, [placeholders] and text marked [PERLU KONFIRMASI] are never shown.
 */
export interface Project {
  slug: string
  title: Localized
  /** Short name for the work list and the breadcrumb, e.g. "Ford & Baic + CRM". Falls back to the title. */
  short_title?: string
  /** What it is in a few words, shown on the folder cards, e.g. "Online shoe store + admin". */
  kind?: Localized
  summary: Localized
  role?: Localized
  period?: Localized
  team?: Localized
  /** Company, client, course or personal */
  context?: Localized
  stack: string[]
  /** The few tools named on the home page; falls back to the first five of `stack`. */
  stack_main?: string[] | null
  /** The two screens that stick out of the folder card; falls back to the first gallery image and the cover. */
  card_images?: string[] | null
  cover?: string
  /** Short page name of the cover for the home preview, e.g. "Home". */
  cover_name?: Localized
  cover_caption?: Localized
  featured: boolean
  /** true keeps the project in content but off the site (home, /work, case study page). */
  hidden?: boolean
  case_study?: boolean
  order: number
  /**
   * live: public site (no chip); demo: a working copy to try; internal: built but never released;
   * coming-soon: client project whose live demo is not up yet. Shown as a chip in the info strip and on /work.
   */
  status?: ProjectStatus | ''
  /** demo: a working copy of a project that has no public site; download: a file to download, such as an APK. */
  links?: { live?: string; demo?: string; repo?: string; download?: string }
  /** One line under the buttons, e.g. what the demo can and cannot do. */
  demo_note?: Localized
  /** Unlisted YouTube link for a walkthrough, embedded under the cover through youtube-nocookie.com. */
  video?: string
  /** Home page preview: architecture diagram for the merge engine. */
  panel?: Panel
  context_problem?: Localized
  features?: { title: Localized; text: Localized }[]
  architecture?: { steps?: { label: string; note?: string }[]; image?: string }
  decisions?: { title: Localized; reason: Localized }[]
  challenges?: { challenge: Localized; solution: Localized }[]
  results?: { value?: string; text: Localized }[]
  improvements?: Localized
  /** name: short page name for the home preview, e.g. "Search".
   *  group: optional heading the image is filed under, e.g. "Home page"; images with the same group sit together. */
  gallery?: { image: string; name?: Localized; caption?: Localized; group?: Localized }[]
}

export interface SkillGroup {
  title: Localized
  items: Localized
}

/** A tool shown with its logo. */
export interface LogoItem {
  /** Simple Icons slug, mapped in lib/icons.ts; empty or unknown shows "{ }" */
  icon: string
  label: string
  /** Uploaded logo (transparent PNG or SVG) for tools Simple Icons does not have; wins over `icon`. */
  image?: string | null
}

/** One logo in the Stack rail under the hero. */
export interface RailItem extends LogoItem {
  /** Brand colour on hover (dark theme); the light theme darkens it in CSS */
  color: string
  /** 1 (moves left) or 2 (moves right); the CMS may save it as a string */
  row: number | string
}

export interface Skills {
  groups: SkillGroup[]
  rail?: RailItem[]
  beyondCode: Localized
}

export interface Education {
  period: Localized
  title: string
  desc: Localized
}

export const profile = profileJson as Profile
export const experience = experienceJson as Experience[]
const projectFiles = import.meta.glob<Project>('../../content/projects/*.md', { eager: true, import: 'default' })
/** Every project by slug, hidden ones included, so other content can name a project without linking to it. */
export const projectsBySlug = new Map(Object.values(projectFiles).map((p) => [p.slug, p]))
export const projects = Object.values(projectFiles)
  .filter((p) => !p.hidden)
  .map((p) => ({ ...p, stack: p.stack ?? [] }))
  .sort((a, b) => a.order - b.order)
export const caseStudies = projects.filter((p) => p.case_study)
export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)
export const skills = skillsJson as unknown as Skills
export const education = educationJson as Education[]
export const ui = uiJson

/** Empty strings and `[...]` values are placeholders the owner still has to fill in. */
export const isPlaceholder = (value: string | undefined | null): boolean =>
  !value || value.trim() === '' || /^\s*\[.*\]\s*$/.test(value) || /\[PERLU KONFIRMASI\]/i.test(value)

/** A URL that is safe to render as a link (non-empty and not a placeholder). */
export const usableUrl = (value: string | undefined | null): string | null =>
  isPlaceholder(value) ? null : (value as string).trim()

export const isExternal = (href: string): boolean => /^https?:\/\//.test(href)

/** The 11-character id of a YouTube link (watch, youtu.be, shorts, embed), or null for anything else. */
export const youtubeId = (url: string | undefined | null): string | null => {
  const href = usableUrl(url)
  if (!href) return null
  const m = href.match(/^https?:\/\/(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})(?:[?&#/]|$)/)
  return m ? m[1] : null
}

/** Statuses that get a chip; live has none because the Visit site button already says it. */
export const statusChip = (status: Project['status']): Exclude<ProjectStatus, 'live'> | null =>
  status === 'demo' || status === 'internal' || status === 'coming-soon' ? status : null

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
