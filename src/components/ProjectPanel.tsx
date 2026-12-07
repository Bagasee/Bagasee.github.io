import { ArrowDown, Check } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Project } from '../lib/content'
import { isPlaceholder, ui } from '../lib/content'
import { useT } from '../lib/i18n'

/** Right-hand visual of a featured project: screenshot, or a panel described in JSON. */
export function ProjectPanel({ project }: { project: Project }) {
  const { pick, fmt } = useT()
  const panel = project.panel
  const image = isPlaceholder(project.image) ? null : project.image
  const isPhone = panel?.device === 'phone'

  if (image) {
    const img = (
      <img
        src={image}
        alt={fmt(ui.labels.screenshot, { title: project.title })}
        loading="lazy"
        decoding="async"
        className={isPhone ? 'h-[280px] w-[150px] rounded-[26px] border border-ol2 object-cover' : 'aspect-[4/3] w-full rounded-2xl border border-ol object-cover'}
      />
    )
    return isPhone ? <PhoneStage>{img}</PhoneStage> : img
  }

  if (panel?.type === 'flow') {
    const steps = panel.steps ?? []
    return (
      <div
        className="mono flex flex-col gap-3 rounded-2xl border border-ol p-[22px] text-xs"
        style={{ background: 'radial-gradient(circle at 100% 100%, color-mix(in srgb, var(--pc) 16%, transparent), transparent 60%), var(--lo)' }}
      >
        <PanelHeader title={panel.title} badge={panel.badge} live />
        <ol className="m-0 flex list-none flex-col gap-3 p-0">
          {steps.map((step, i) => {
            const last = i === steps.length - 1
            return (
              <li key={i} className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex size-[26px] shrink-0 items-center justify-center rounded-[7px]"
                  style={
                    last
                      ? { background: 'linear-gradient(135deg, var(--brand-1), var(--brand-3))', color: 'var(--on-brand)' }
                      : { background: 'color-mix(in srgb, var(--pc) 12%, var(--lo))', color: 'var(--pc)' }
                  }
                >
                  {last ? <Check size={14} strokeWidth={2.4} /> : i + 1}
                </span>
                <span className={last ? 'text-on' : 'text-var'}>{pick(step)}</span>
              </li>
            )
          })}
        </ol>
      </div>
    )
  }

  if (panel?.type === 'pipeline') {
    const sources = panel.sources ?? []
    return (
      <div
        className="mono flex flex-col gap-3.5 rounded-2xl border border-ol p-[22px] text-xs"
        style={{ background: 'radial-gradient(circle at 100% 100%, color-mix(in srgb, var(--pc) 14%, transparent), transparent 60%), var(--lo)' }}
      >
        <PanelHeader title={panel.title} badge={panel.badge} />
        <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${Math.max(1, sources.length)}, minmax(0, 1fr))` }}>
          {sources.map((s) => (
            <div key={s} className="rounded-lg border border-ol bg-ct p-3 text-var">
              {s}
            </div>
          ))}
        </div>
        {panel.via && (
          <div className="flex items-center justify-center gap-2 text-pc">
            <ArrowDown size={14} strokeWidth={2} aria-hidden />
            {panel.via}
            <ArrowDown size={14} strokeWidth={2} aria-hidden />
          </div>
        )}
        {panel.target && (
          <div
            className="rounded-lg border border-transparent p-3 text-center"
            style={{ background: 'linear-gradient(var(--ct), var(--ct)) padding-box, linear-gradient(90deg, var(--sky), var(--mint)) border-box' }}
          >
            {panel.target}
          </div>
        )}
      </div>
    )
  }

  // placeholder (default)
  const label = panel?.label || '[SCREENSHOT]'
  if (isPhone) {
    return (
      <PhoneStage>
        <div
          role="img"
          aria-label={pick(ui.labels.placeholder)}
          className="mono flex h-[280px] w-[150px] items-center justify-center rounded-[26px] border border-ol2 bg-ct px-3 text-center text-[11px] text-var"
          style={{ boxShadow: '0 30px 60px -30px var(--sh)' }}
        >
          {label}
        </div>
      </PhoneStage>
    )
  }
  return (
    <div
      role="img"
      aria-label={pick(ui.labels.placeholder)}
      className="mono flex aspect-[4/3] items-center justify-center rounded-2xl border border-ol px-4 text-center text-xs text-var"
      style={{
        background:
          'radial-gradient(circle at 25% 20%, color-mix(in srgb, var(--pc) 30%, transparent), transparent 55%), radial-gradient(circle at 85% 90%, color-mix(in srgb, var(--acc) 22%, transparent), transparent 55%), var(--lo)',
      }}
    >
      {label}
    </div>
  )
}

function PanelHeader({ title, badge, live = false }: { title?: string; badge?: string; live?: boolean }) {
  return (
    <div className="flex justify-between gap-3 border-b border-ol pb-3">
      <span>{title}</span>
      {badge && (
        <span className="inline-flex items-center gap-1.5" style={{ color: live ? 'var(--mint)' : 'var(--pc)' }}>
          {live && <span aria-hidden className="size-1.5 rounded-full bg-mint" />}
          {badge}
        </span>
      )}
    </div>
  )
}

function PhoneStage({ children }: { children: ReactNode }) {
  return (
    <div
      className="flex justify-center rounded-2xl border border-ol p-5"
      style={{
        background:
          'radial-gradient(circle at 70% 30%, color-mix(in srgb, var(--pc) 22%, transparent), transparent 60%), radial-gradient(circle at 20% 90%, color-mix(in srgb, var(--sky) 14%, transparent), transparent 55%), var(--lo)',
      }}
    >
      {children}
    </div>
  )
}
