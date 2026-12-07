import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { isExternal, ui } from '../../lib/content'
import { useT } from '../../lib/i18n'

interface SmartLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: ReactNode
}

/** Anchor that opens external URLs in a new tab with the right rel + SR hint. */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  const { pick } = useT()
  const external = isExternal(href)
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
      {external && <span className="sr-only"> {pick(ui.labels.opensNewTab)}</span>}
    </a>
  )
}
