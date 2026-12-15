import type { ReactNode } from 'react'
import { isExternal, ui } from '../../lib/content'
import { useT } from '../../lib/i18n'
import { ArrowIcon, ArrowOutIcon } from './Icons'

/** Rounded button link: orange when `primary`, outlined otherwise. Links that leave the site open in a new tab and say so. */
export function PillLink({ href, primary = false, download = false, children }: { href: string; primary?: boolean; download?: boolean; children: ReactNode }) {
  const { pick } = useT()
  const external = isExternal(href)
  return (
    <a
      href={href}
      download={download && !external ? '' : undefined}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`btn btn-pill ${primary ? 'btn-primary' : 'btn-outline'}`}
    >
      {children}
      {external ? <ArrowOutIcon size={15} /> : !download && <ArrowIcon size={15} />}
      {external && <span className="sr-only">{pick(ui.labels.opensNewTab)}</span>}
    </a>
  )
}
