import { useEffect } from 'react'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Toolkit } from './components/Toolkit'
import { Backdrop } from './components/ui/Backdrop'
import { usePageReady } from './lib/page-shown'
import { startSmoothScroll } from './lib/smooth-scroll'

export default function App() {
  useEffect(() => startSmoothScroll(), [])
  usePageReady()

  return (
    <div id="top" className="relative isolate flow-root min-h-screen">
      <Backdrop />
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
