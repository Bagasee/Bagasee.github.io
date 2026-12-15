import { ProjectFolder } from '../components/ProjectFolder'
import { PageHeader } from '../components/ui/PageHeader'
import { Reveal } from '../components/ui/Reveal'
import { TwoTone } from '../components/ui/TwoTone'
import { projects, ui } from '../lib/content'
import { useT } from '../lib/i18n'

/** Every visible project in CMS order, as the same folders as on the home page, up to four in a row. */
export function WorkIndex() {
  const { pick } = useT()
  return (
    <main id="main" className="container-x">
      <PageHeader
        label={pick(ui.work.label)}
        title={<TwoTone title={ui.work.title} accent={ui.work.titleAccent} />}
        intro={pick(ui.work.intro)}
      />
      <ol aria-label={`${pick(ui.work.title)} ${pick(ui.work.titleAccent)}`} className="m-0 mt-14 grid list-none grid-cols-1 gap-x-7 gap-y-14 p-0 min-[40.0625rem]:grid-cols-2 d:mt-16 d:grid-cols-3 min-[68.75rem]:grid-cols-4">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug} className="rv-glass">
            <ProjectFolder project={p} number={i + 1} compact as="h2" />
          </Reveal>
        ))}
      </ol>
    </main>
  )
}
