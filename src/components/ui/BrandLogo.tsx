import { iconPaths } from '../../lib/icons'

/** A Simple Icons logo by slug (lib/icons.ts). An empty or unknown slug shows the symbol "{ }". Decorative: the name sits next to it. */
export function BrandLogo({ icon, size, className }: { icon?: string; size: number; className: string }) {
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
