import { ArrowLeft } from 'lucide-react'
import { ui } from './lib/content'
import { useT } from './lib/i18n'
import { LanguageToggle, Logo, ThemeToggle } from './components/Nav'
import { Grain } from './components/ui/Grain'

export default function NotFound() {
  const { pick } = useT()
  return (
    <div id="top" className="relative flex min-h-screen flex-col overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: 'var(--aurora)' }}>
        <div className="blob top-[-200px] left-[-180px] size-[560px]" style={{ background: 'radial-gradient(circle, var(--b1), transparent 65%)' }} />
        <div className="blob top-10 right-[-160px] size-[520px]" style={{ background: 'radial-gradient(circle, var(--b2), transparent 65%)', animationDelay: '-8s' }} />
      </div>
      <Grain />
      <header className="relative border-b border-ol">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Logo />
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main" className="container-x relative flex flex-1 flex-col justify-center py-24">
        <div className="eyebrow">{pick(ui.notFound.code)}</div>
        <h1 className="mt-5 max-w-[720px] font-display text-[40px] leading-[46px] font-bold tracking-[-2px] md:text-[68px] md:leading-[74px]">
          {pick(ui.notFound.title)}
        </h1>
        <p className="mt-6 max-w-[560px] text-[17px] leading-7 text-var">{pick(ui.notFound.text)}</p>
        <div className="mt-9">
          <a href="/" className="btn btn-brand inline-flex items-center gap-2 rounded-[10px] px-[22px] py-3.5 text-[15px] font-semibold">
            <ArrowLeft size={16} strokeWidth={2} aria-hidden />
            {pick(ui.buttons.backHome)}
          </a>
        </div>
      </main>
    </div>
  )
}
