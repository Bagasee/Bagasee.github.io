import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { type RailItem, skills, ui } from '../lib/content'
import { iconPaths } from '../lib/icons'
import { useT } from '../lib/i18n'
import { Reveal } from './ui/Reveal'

const items = (skills.rail ?? []).filter((r) => r.label?.trim())
const rows = [1, 2].map((n) => items.filter((r) => (Number(r.row) === 2 ? 2 : 1) === n)).filter((r) => r.length > 0)

function Chip({ item, hidden }: { item: RailItem; hidden: boolean }) {
  const path = item.icon ? iconPaths[item.icon.trim().toLowerCase()] : undefined
  return (
    <li className={`chip${hidden ? ' rail-dup' : ''}`} aria-hidden={hidden || undefined} style={{ '--bc': item.color } as CSSProperties}>
      {path ? (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" className="chip-logo">
          <path d={path} />
        </svg>
      ) : (
        <span aria-hidden="true" className="chip-logo chip-symbol">
          {'{ }'}
        </span>
      )}
      <span className="chip-name">{item.label}</span>
    </li>
  )
}

/**
 * One endless row. The items are repeated until one copy is wider than the panel, then the copy is
 * doubled and the track slides by exactly -50%, so the loop has no seam. Only the first set is read
 * by screen readers; every repeat is aria-hidden (and not rendered at all under reduced motion).
 */
function Row({ list, reverse }: { list: RailItem[]; reverse: boolean }) {
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const [sets, setSets] = useState(1)
  const [held, setHeld] = useState(false)

  useLayoutEffect(() => {
    const vp = viewport.current
    const tr = track.current
    // Under reduced motion the repeats are not rendered and the row wraps, so nothing to measure.
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!vp || !tr || still.matches) return
    const measure = () => {
      // Width of one set = where the first repeat starts, measured from the first item.
      const first = tr.children[0] as HTMLElement | undefined
      const repeat = tr.children[list.length] as HTMLElement | undefined
      const setWidth = first && repeat ? repeat.offsetLeft - first.offsetLeft : 0
      if (setWidth <= 0) return
      const needed = Math.min(12, Math.max(1, Math.ceil((vp.clientWidth + 1) / setWidth)))
      setSets((current) => (current === needed ? current : needed))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(vp)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [list.length, sets])

  // Touch: pressing and holding a skill pauses its row (CSS :active is unreliable for touch).
  const hold = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' && (e.target as HTMLElement).closest('.chip')) setHeld(true)
  }
  const release = () => setHeld(false)

  const copies = Array.from({ length: sets * 2 }, (_, i) => i)
  return (
    <div ref={viewport} className="rail-viewport">
      <ul
        ref={track}
        className={`rail-track${reverse ? ' rail-reverse' : ''}${held ? ' rail-held' : ''}`}
        onPointerDown={hold}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
      >
        {copies.flatMap((c) => list.map((item, i) => <Chip key={`${c}-${i}`} item={item} hidden={c > 0} />))}
      </ul>
    </div>
  )
}

/** "Stack rail" under the hero (DESIGN.md 7.2): two rows of logos moving in opposite directions. */
export function StackRail() {
  const { pick, fmt } = useT()
  if (rows.length === 0) return null
  return (
    <div className="container-x">
      <Reveal as="section" className="glass rail" aria-labelledby="rail-title">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-6 pb-[18px]">
          <h2 id="rail-title" className="rail-title m-0">
            {pick(ui.hero.railTitle)}
          </h2>
          <p className="t-meta m-0 text-text-3">{fmt(ui.hero.railCount, { n: items.length })}</p>
        </div>
        <div className="flex flex-col gap-3">
          {rows.map((list, i) => (
            <Row key={i} list={list} reverse={i === 1} />
          ))}
        </div>
      </Reveal>
    </div>
  )
}
