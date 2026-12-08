import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { isExternal, ui } from '../../lib/content'
import { useT } from '../../lib/i18n'

interface SmartLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: ReactNode
}

/**
 * Anchor that opens other sites in a new tab. Only those links get the
 * arrow (DESIGN.md 8.2: it tells the visitor the link leaves the page).
 */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  const { pick } = useT()
  const external = isExternal(href)
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
      {external && (
        <>
          <span aria-hidden="true"> ↗</span>
          <span className="sr-only"> {pick(ui.labels.opensNewTab)}</span>
        </>
      )}
    </a>
  )
}
