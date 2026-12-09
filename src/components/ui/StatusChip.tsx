import { type Project, statusChip, ui } from '../../lib/content'
import { useT } from '../../lib/i18n'

/** Release status of a project (demo, internal, coming soon). Renders nothing for live or empty. */
export function StatusChip({ status, className = '' }: { status: Project['status']; className?: string }) {
  const { pick } = useT()
  const s = statusChip(status)
  if (!s) return null
  return (
    <span className={`status-chip ${className}`} data-status={s}>
      {pick(ui.work.status[s])}
    </span>
  )
}
