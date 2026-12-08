import { useEffect } from 'react'
import { Footer } from '../components/Footer'
import { Nav } from '../components/Nav'
import { Backdrop } from '../components/ui/Backdrop'
import { startSmoothScroll } from '../lib/smooth-scroll'
import NotFound from '../NotFound'
import { CaseStudy } from './CaseStudy'
import { resolveWorkRoute } from './routes'
import { WorkIndex } from './WorkIndex'

/** /work and /work/<slug>. Prerendered to static HTML at build, rendered again in the browser. */
export function WorkApp({ path }: { path: string }) {
  useEffect(() => startSmoothScroll(), [])
  const route = resolveWorkRoute(path)
  if (route.kind === 'missing') return <NotFound />
  return (
    <div id="top" className="relative isolate flow-root min-h-screen">
      <Backdrop />
      <Nav page="work" />
      {route.kind === 'index' ? <WorkIndex /> : <CaseStudy key={route.project.slug} project={route.project} />}
      <div className="mt-24">
        <Footer />
      </div>
    </div>
  )
}
