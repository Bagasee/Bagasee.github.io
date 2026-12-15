import { useEffect } from 'react'
import { Footer } from '../components/Footer'
import { Nav } from '../components/Nav'
import { Backdrop } from '../components/ui/Backdrop'
import { usePageReady } from '../lib/page-shown'
import { startSmoothScroll } from '../lib/smooth-scroll'
import NotFound from '../NotFound'
import { CaseStudy } from './CaseStudy'
import { resolveRoute, sectionOf } from './routes'
import { ExperienceDetail } from './ExperienceDetail'
import { ContactPage, ExperiencePage, ToolkitPage } from './SectionPages'
import { WorkIndex } from './WorkIndex'

/** Every page except home. Prerendered to static HTML at build, rendered again in the browser. */
export function PageApp({ path }: { path: string }) {
  useEffect(() => startSmoothScroll(), [])
  usePageReady()
  const route = resolveRoute(path)
  if (route.kind === 'missing') return <NotFound />
  return (
    <div id="top" className="relative isolate flow-root min-h-screen">
      <Backdrop />
      <Nav current={sectionOf(route)} />
      {route.kind === 'work' && <WorkIndex />}
      {route.kind === 'case' && <CaseStudy key={route.project.slug} project={route.project} />}
      {route.kind === 'experience' && <ExperiencePage />}
      {route.kind === 'job' && <ExperienceDetail key={route.job.company + route.job.role} job={route.job} />}
      {route.kind === 'toolkit' && <ToolkitPage />}
      {route.kind === 'contact' && <ContactPage />}
      <div className="mt-24">
        <Footer />
      </div>
    </div>
  )
}
