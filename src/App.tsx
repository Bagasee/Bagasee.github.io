import { useEffect } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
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
        <About />
        <Projects />
        <Experience />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
