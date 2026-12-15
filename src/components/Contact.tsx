import { useEffect, useRef, useState } from 'react'
import { isPlaceholder, profile, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { PillLink } from './ui/PillLink'
import { Reveal } from './ui/Reveal'
import { TwoTone } from './ui/TwoTone'
import { Whereabouts } from './ui/Whereabouts'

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

/** Dark glass box with the email (click to copy) and the links. */
function ContactBox() {
  const { pick } = useT()
  const { contact } = profile
  const email = isPlaceholder(contact.email) ? null : contact.email.trim()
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
    { href: usableUrl(contact.cv), label: pick(ui.nav.resume), download: true },
  ].filter((l): l is { href: string; label: string; download?: boolean } => Boolean(l.href))

  if (!email && links.length === 0) return null
  return (
    <div className="glass flex flex-col gap-3 rounded-[28px] p-4 sm:p-5">
      {email && (
        <>
          <button
            type="button"
            onClick={onCopy}
            aria-label={`${pick(ui.buttons.copyEmail)}: ${email}`}
            className="btn btn-solid w-full justify-between gap-4 rounded-full px-6 py-[18px] text-left"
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
            <li key={l.label} className="grid">
              <PillLink href={l.href} download={l.download}>
                {l.label}
              </PillLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const panel = 'studio contact-panel grid grid-cols-1 items-center gap-10 rounded-[32px] px-6 py-12 sm:px-10 d:grid-cols-[minmax(0,1fr)_440px] d:gap-14 d:px-14'

/** /contact: the heading is in the page header, so the panel says whether I am available and where I am. */
export function ContactPanel() {
  const { real } = useT()
  const status = real(profile.status)
  return (
    <Reveal className="mt-14 d:mt-16">
      <section aria-labelledby={status ? 'contact-status' : undefined} className={`${panel} d:py-16`}>
        <div>
          {status && (
            <h2 id="contact-status" className="t-h2-case m-0 max-w-[480px]">
              {status}
            </h2>
          )}
          <div className="mt-5 flex items-center gap-2.5 text-[13px] text-text-2">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-ok" />
            <Whereabouts />
          </div>
        </div>
        <ContactBox />
      </section>
    </Reveal>
  )
}

/** Home page section: studio gradient like the hero, in both themes. */
export function Contact() {
  const { pick, real } = useT()
  const { contact } = profile
  const text = real(contact.text)
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-x pt-28 pb-20 d:pt-40 d:pb-28">
      <Reveal>
        <div className={`${panel} d:py-[72px]`}>
          <div>
            <p className="sec-label m-0">{pick(ui.sections.contact.label)}</p>
            {/* The studio's accent is white; the heading takes the light orange instead */}
            <h2 id="contact-title" className="t-contact mt-5 mb-0 [--accent:var(--accent-3)]">
              <TwoTone title={contact.title} accent={contact.titleAccent} />
            </h2>
            {text && <p className="t-body-lg mt-5 mb-0 text-text-2">{text}</p>}
          </div>
          <ContactBox />
        </div>
      </Reveal>
    </section>
  )
}
