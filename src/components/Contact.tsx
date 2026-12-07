import { Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { Grain } from './ui/Grain'
import { Reveal } from './ui/Reveal'
import { SmartLink } from './ui/SmartLink'

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for browsers/contexts without the async Clipboard API.
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

export function Contact() {
  const { pick } = useT()
  const { contact } = profile
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onCopy = async () => {
    if (await copyText(contact.email)) {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1800)
    }
  }

  const links = [
    { label: ui.buttons.github, href: usableUrl(contact.github) },
    { label: ui.buttons.linkedin, href: usableUrl(contact.linkedin) },
    { label: ui.nav.resume, href: usableUrl(contact.cv) },
  ].filter((l): l is { label: typeof l.label; href: string } => l.href !== null)

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-ol">
      <div className="container-x py-16 md:py-24">
        <Reveal>
          <div className="contact-panel relative overflow-hidden rounded-[28px] px-6 py-12 md:px-14 md:py-[72px]">
            <Grain opacity={0.12} blend="multiply" frequency={0.9} />
            <div aria-hidden className="contact-ring pointer-events-none absolute top-[-160px] right-[-120px] size-[460px] rounded-full" />

            <div className="relative grid grid-cols-1 items-end gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="mono text-xs tracking-[1.5px] text-on-brand-soft uppercase">{pick(ui.sections.contact.eyebrow)}</div>
                <h2
                  id="contact-title"
                  className="mt-3.5 mb-4 font-display text-[36px] leading-[42px] font-bold tracking-[-1.5px] md:text-[52px] md:leading-[58px]"
                >
                  {pick(contact.title)}
                </h2>
                <p className="m-0 max-w-[480px] text-[17px] leading-[27px] text-on-brand-soft">{pick(contact.text)}</p>
              </div>

              <div className="flex flex-col gap-3 md:col-span-5">
                <button
                  type="button"
                  onClick={onCopy}
                  aria-label={`${pick(ui.buttons.copyEmail)}: ${contact.email}`}
                  className="btn ink-btn flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border-0 px-5 py-[18px] text-left text-[15px] font-semibold"
                >
                  <span className="min-w-0 truncate">{contact.email}</span>
                  <span className="mono inline-flex shrink-0 items-center gap-1.5 text-xs text-ink-acc uppercase">
                    {!copied && <Copy size={14} strokeWidth={2} aria-hidden />}
                    {pick(copied ? ui.buttons.copied : ui.buttons.copy)}
                  </span>
                </button>
                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? pick(ui.buttons.copied) : ''}
                </span>

                <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${links.length}, minmax(0, 1fr))` }}>
                  {links.map((l) => (
                    <SmartLink
                      key={l.href}
                      href={l.href}
                      className="btn contact-ghost rounded-[10px] p-3.5 text-center text-sm font-semibold"
                    >
                      {pick(l.label)}
                    </SmartLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
