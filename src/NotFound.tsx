import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { Backdrop } from './components/ui/Backdrop'
import { PageHeader } from './components/ui/PageHeader'
import { PillLink } from './components/ui/PillLink'
import { Reveal } from './components/ui/Reveal'
import { StudioPanel } from './components/ui/StudioPanel'
import { TwoTone } from './components/ui/TwoTone'
import { ui } from './lib/content'
import { useT } from './lib/i18n'
import { usePageReady } from './lib/page-shown'

/** 404: the same header as the other pages, then a studio panel with the ways back. */
export default function NotFound() {
  usePageReady()
  const { pick } = useT()
  return (
    <div id="top" className="relative isolate flex min-h-screen flex-col">
      <Backdrop />
      <Nav current="other" />
      <main id="main" className="container-x flex-1">
        <PageHeader label={pick(ui.notFound.code)} title={<TwoTone title={ui.notFound.title} accent={ui.notFound.titleAccent} />} intro={pick(ui.notFound.text)} />
        <Reveal className="mt-14 d:mt-16">
          <StudioPanel className="d:py-16">
            <div aria-hidden="true" className="[container-type:inline-size]">
              <p className="t-404 m-0">404</p>
            </div>
            <nav aria-label={pick(ui.notFound.links)} className="glass rounded-[28px] p-4 sm:p-5">
              <ul className="m-0 grid list-none grid-cols-1 gap-3 sm:grid-cols-2 p-0">
                <li className="grid sm:col-span-2">
                  <PillLink href="/" primary>
                    {pick(ui.buttons.backHome)}
                  </PillLink>
                </li>
                <li className="grid">
                  <PillLink href="/work">{pick(ui.buttons.viewWork)}</PillLink>
                </li>
                <li className="grid">
                  <PillLink href="/contact">{pick(ui.buttons.contactMe)}</PillLink>
                </li>
              </ul>
            </nav>
          </StudioPanel>
        </Reveal>
      </main>
      <div className="mt-24">
        <Footer />
      </div>
    </div>
  )
}
