import { ContactPanel } from '../components/Contact'
import { ExperienceTimeline } from '../components/Experience'
import { ToolkitBody } from '../components/Toolkit'
import { PageHeader } from '../components/ui/PageHeader'
import { TwoTone } from '../components/ui/TwoTone'
import { profile, ui } from '../lib/content'
import { useT } from '../lib/i18n'

/** /experience: every position on the same timeline as the home page. */
export function ExperiencePage() {
  const { pick } = useT()
  return (
    <main id="main" className="container-x">
      <PageHeader label={pick(ui.pages.experience.label)} title={<TwoTone title={ui.sections.experience.title} accent={ui.sections.experience.titleAccent} />} intro={pick(ui.pages.experience.intro)} />
      <ExperienceTimeline />
    </main>
  )
}

/** /toolkit: skill groups, education and the paragraph beyond code. */
export function ToolkitPage() {
  const { pick } = useT()
  return (
    <main id="main" className="container-x">
      <PageHeader label={pick(ui.pages.toolkit.label)} title={<TwoTone title={ui.sections.toolkit.title} accent={ui.sections.toolkit.titleAccent} />} intro={pick(ui.pages.toolkit.intro)} />
      <ToolkitBody />
    </main>
  )
}

/** /contact: page header, then the studio panel with availability and the ways to get in touch. */
export function ContactPage() {
  const { pick, real } = useT()
  const { contact } = profile
  return (
    <main id="main" className="container-x">
      <PageHeader label={pick(ui.pages.contact.label)} title={<TwoTone title={contact.title} accent={contact.titleAccent} />} intro={real(contact.text)} />
      <ContactPanel />
    </main>
  )
}
