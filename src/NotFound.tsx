import { ui } from './lib/content'
import { useT } from './lib/i18n'
import { LanguageToggle, Logo, ThemeToggle } from './components/Nav'

export default function NotFound() {
  const { pick } = useT()
  return (
    <div id="top" className="relative flex min-h-screen flex-col overflow-hidden">
      <header className="border-b border-line">
        <div className="container-x flex h-[60px] items-center justify-between gap-4">
          <Logo href="/" />
          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main" className="container-x relative flex flex-1 flex-col justify-center py-24">
        <p className="t-meta m-0 flex items-center gap-3 text-text-3">
          <span aria-hidden="true" className="tick" />
          {pick(ui.notFound.code)}
        </p>
        <h1 className="t-display mt-6 mb-0 max-w-[14em]">{pick(ui.notFound.title)}</h1>
        <p className="t-body-lg measure mt-6 mb-0 text-text-2">{pick(ui.notFound.text)}</p>
        <div className="mt-9">
          <a href="/" className="btn btn-primary">
            {pick(ui.buttons.backHome)}
          </a>
        </div>
      </main>
      <div aria-hidden="true" className="lamp" />
    </div>
  )
}
