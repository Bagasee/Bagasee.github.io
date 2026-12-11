import { isPlaceholder } from '../../lib/content'
import { iconPaths } from '../../lib/icons'

/**
 * A logo next to a tool name. Decorative: the name sits next to it.
 * - `image`: an uploaded logo (transparent PNG or SVG). It is used as a mask filled with the
 *   current text colour, so it matches the Simple Icons logos and follows the theme.
 * - `icon`: a Simple Icons slug (lib/icons.ts).
 * - Neither, or an unknown slug: the symbol "{ }".
 */
export function BrandLogo({ icon, image, size, className }: { icon?: string; image?: string | null; size: number; className: string }) {
  if (image && !isPlaceholder(image)) {
    const mask = `url("${image.trim()}") center / contain no-repeat`
    return (
      <span
        aria-hidden="true"
        className={`${className} inline-block shrink-0`}
        style={{ width: size, height: size, backgroundColor: 'currentColor', mask, WebkitMask: mask }}
      />
    )
  }
  const path = icon ? iconPaths[icon.trim().toLowerCase()] : undefined
  if (!path) {
    return (
      <span aria-hidden="true" className={`${className} chip-symbol`}>
        {'{ }'}
      </span>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
      <path d={path} />
    </svg>
  )
}
