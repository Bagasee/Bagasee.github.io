import { Contact } from '../components/Contact'
import { ExperienceTimeline } from '../components/Experience'
import { ToolkitBody } from '../components/Toolkit'
import { PageHeader } from '../components/ui/PageHeader'
import { ui } from '../lib/content'
import { useT } from '../lib/i18n'

/** /experience: every position on the same timeline as the home page. */
export function ExperiencePage() {
  const { pick } = useT()
  return (
    <main id="main" className="container-x">
      <PageHeader label={pick(ui.pages.experience.label)} title={pick(ui.sections.experience.title)} intro={pick(ui.pages.experience.intro)} />
      <ExperienceTimeline />
    </main>
  )
}

/** /toolkit: skill groups, education and the paragraph beyond code. */
export function ToolkitPage() {
  const { pick } = useT()
  return (
    <main id="main" className="container-x">
      <PageHeader label={pick(ui.pages.toolkit.label)} title={pick(ui.sections.toolkit.title)} intro={pick(ui.pages.toolkit.intro)} />
      <ToolkitBody />
    </main>
  )
}

/** /contact: the contact panel is the whole page. */
export function ContactPage() {
  return (
    <main id="main">
      <Contact asPage />
    </main>
  )
}
