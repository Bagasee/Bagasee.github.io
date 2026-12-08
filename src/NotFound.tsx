import { ui } from './lib/content'
import { useT } from './lib/i18n'
import { LanguageToggle, Logo, ThemeToggle } from './components/Nav'
import { Backdrop } from './components/ui/Backdrop'

export default function NotFound() {
  const { pick } = useT()
  return (
    <div id="top" className="relative isolate flex min-h-screen flex-col">
      <Backdrop />
      <header className="container-x sticky top-4 z-30 mt-4">
        <div className="glass flex items-center justify-between gap-3 rounded-2xl py-1.5 pr-2 pl-4 d:pl-5">
          <Logo href="/" />
          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main" className="container-x flex flex-1 flex-col justify-center py-24">
        <p className="sec-label m-0">{pick(ui.notFound.code)}</p>
        <h1 className="t-display mt-6 mb-0 max-w-[14em]">{pick(ui.notFound.title)}</h1>
        <p className="t-body-lg mt-6 mb-0 max-w-[36em] text-text-2">{pick(ui.notFound.text)}</p>
        <div className="mt-9">
          <a href="/" className="btn btn-primary">
            {pick(ui.buttons.backHome)}
          </a>
        </div>
      </main>
    </div>
  )
}
