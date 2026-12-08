import { useEffect, useRef, useState } from 'react'
import { isPlaceholder, profile, ui, usableUrl } from '../lib/content'
import { useT } from '../lib/i18n'
import { GitHubIcon, LinkedInIcon } from './ui/Icons'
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

/** The one full colour block on the page: closing call to action. */
export function Contact() {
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

  const github = usableUrl(contact.github)
  const linkedin = usableUrl(contact.linkedin)
  const cv = usableUrl(contact.cv)

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-x pt-[72px] pb-16 lg:pt-24 lg:pb-24">
      <Reveal>
        <div className="contact-panel grid grid-cols-1 gap-x-6 gap-y-10 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:px-14 lg:py-16">
          <div className="lg:col-span-6">
            <p className="t-meta m-0 flex items-center gap-3">
              <span aria-hidden="true">04</span>
              <span aria-hidden="true" className="tick" style={{ background: 'var(--accent-ink)' }} />
              {pick(ui.sections.contact.title)}
            </p>
            <h2 id="contact-title" className="t-h2 mt-5 mb-0">
              {pick(contact.title)}
            </h2>
            {text && <p className="t-body-lg mt-4 mb-0 max-w-[28em]">{text}</p>}
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6 lg:items-end lg:text-right">
            {email && (
              <div className="flex w-full flex-col gap-3 lg:items-end">
                <a href={`mailto:${email}`} className="ink-link t-h3 self-start [overflow-wrap:anywhere] lg:self-end">
                  {email.split('@')[0]}
                  <wbr />@{email.split('@').slice(1).join('@')}
                </a>
                <button type="button" onClick={onCopy} className="ink-btn t-ui self-start lg:self-end" aria-label={`${pick(ui.buttons.copyEmail)}: ${email}`}>
                  {state === 'copied' ? pick(ui.buttons.copied) : pick(ui.buttons.copy)}
                </button>
                <span role="status" aria-live="polite" className={state === 'failed' ? 't-meta' : 'sr-only'}>
                  {state === 'copied' ? pick(ui.buttons.copied) : state === 'failed' ? pick(ui.buttons.copyFailed) : ''}
                </span>
              </div>
            )}

            <ul className="t-ui m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 lg:justify-end">
              {github && (
                <li>
                  <SmartLink href={github} className="hit gap-2">
                    <GitHubIcon size={18} />
                    <span className="ink-link">{pick(ui.buttons.github)}</span>
                  </SmartLink>
                </li>
              )}
              {linkedin && (
                <li>
                  <SmartLink href={linkedin} className="hit gap-2">
                    <LinkedInIcon size={18} />
                    <span className="ink-link">{pick(ui.buttons.linkedin)}</span>
                  </SmartLink>
                </li>
              )}
              {cv && (
                <li>
                  <a href={cv} className="hit">
                    <span className="ink-link">{pick(ui.nav.resume)}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
