import { useEffect } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { OtherProjects } from './components/OtherProjects'
import { Projects } from './components/Projects'
import { Toolkit } from './components/Toolkit'
import { startSmoothScroll } from './lib/smooth-scroll'

export default function App() {
  useEffect(() => startSmoothScroll(), [])

  return (
    <div id="top" className="min-h-screen">
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <OtherProjects />
        <Experience />
        <Toolkit />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
