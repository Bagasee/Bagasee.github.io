import { useEffect, useRef, useState } from 'react'
import { isPlaceholder, profile, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'
import { SmartLink } from './ui/SmartLink'

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for contexts without the async Clipboard API.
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

type CopyState = 'idle' | 'copied' | 'failed'

/**
 * Studio gradient like the hero, in both themes; a glass box holds the email (click to copy) and the links.
 * On /contact the panel is the page itself, so its title becomes the h1.
 */
export function Contact({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? 'h1' : 'h2'
  const { pick, real } = useT()
  const { contact } = profile
  const email = isPlaceholder(contact.email) ? null : contact.email.trim()
  const text = real(contact.text)
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onCopy = async () => {
    if (!email) return
    const ok = await copyText(email)
    setState(ok ? 'copied' : 'failed')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), ok ? 1800 : 4000)
  }

  const links = [
    { href: usableUrl(contact.github), label: pick(ui.buttons.github) },
    { href: usableUrl(contact.linkedin), label: pick(ui.buttons.linkedin) },
    { href: usableUrl(contact.cv), label: pick(ui.nav.resume) },
  ].filter((l): l is { href: string; label: string } => Boolean(l.href))

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={asPage ? 'container-x pt-16 d:pt-[72px]' : 'container-x pt-28 pb-20 d:pt-40 d:pb-28'}
    >
      <Reveal>
        <div className="studio contact-panel grid grid-cols-1 items-center gap-10 rounded-[28px] px-6 py-12 sm:px-10 d:grid-cols-[minmax(0,1fr)_440px] d:gap-14 d:px-14 d:py-[72px]">
          <div>
            <p className="sec-label m-0">{pick(asPage ? ui.pages.contact.label : ui.sections.contact.label)}</p>
            <Heading id="contact-title" className="t-contact mt-5 mb-0">
              {pick(contact.title)}
            </Heading>
            {text && <p className="t-body-lg mt-5 mb-0 text-text-2">{text}</p>}
          </div>

          {(email || links.length > 0) && (
            <div className="glass flex flex-col gap-3 rounded-[20px] p-4 sm:p-5">
              {email && (
                <>
                  <button
                    type="button"
                    onClick={onCopy}
                    aria-label={`${pick(ui.buttons.copyEmail)}: ${email}`}
                    className="btn btn-solid w-full justify-between gap-4 rounded-[14px] px-5 py-[18px] text-left"
                  >
                    <span className="min-w-0 text-[15px] [overflow-wrap:anywhere] sm:text-base">
                      {email.split('@')[0]}
                      <wbr />@{email.split('@').slice(1).join('@')}
                    </span>
                    <span aria-hidden="true" className="t-meta shrink-0" style={{ color: 'var(--accent-deep)' }}>
                      {state === 'copied' ? pick(ui.buttons.copied) : pick(ui.buttons.copy)}
                    </span>
                  </button>
                  <span role="status" aria-live="polite" className={state === 'failed' ? 't-meta px-1 text-text-2' : 'sr-only'}>
                    {state === 'copied' ? pick(ui.buttons.copied) : state === 'failed' ? pick(ui.buttons.copyFailed) : ''}
                  </span>
                </>
              )}
              {links.length > 0 && (
                <ul className="m-0 grid list-none gap-3 p-0" style={{ gridTemplateColumns: `repeat(${links.length}, minmax(0, 1fr))` }}>
                  {links.map((l) => (
                    <li key={l.label}>
                      <SmartLink href={l.href} className="btn btn-secondary w-full rounded-[12px] bg-[var(--tint)] px-3 text-sm">
                        {l.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
