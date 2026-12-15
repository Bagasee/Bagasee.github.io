import { useRef, useState } from 'react'
import { ui } from '../../lib/content'
import { useT } from '../../lib/i18n'

export type GalleryItem = { image: string; caption: string | null; group: string | null }

/**
 * Screens in a grid, split under a small heading per group (e.g. Home page, Other pages, Admin)
 * in the order the groups first appear. Opens a lightbox that steps through every image.
 */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const { pick, fmt } = useT()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const returnTo = useRef<HTMLButtonElement | null>(null)
  const [current, setCurrent] = useState<number | null>(null)
  const open = (i: number, button: HTMLButtonElement) => {
    returnTo.current = button
    setCurrent(i)
    dialogRef.current?.showModal()
  }
  const step = (d: number) => setCurrent((c) => (c === null ? c : (c + d + items.length) % items.length))
  const item = current === null ? null : items[current]
  const many = items.length > 1

  const groups: { name: string | null; entries: { g: GalleryItem; i: number }[] }[] = []
  items.forEach((g, i) => {
    const found = groups.find((x) => x.name === g.group)
    if (found) found.entries.push({ g, i })
    else groups.push({ name: g.group, entries: [{ g, i }] })
  })

  return (
    <>
      {groups.map((grp, gi) => (
        <div key={grp.name ?? `group-${gi}`} className={gi > 0 ? 'mt-10' : undefined}>
          {grp.name && groups.length > 1 && <h3 className="t-meta m-0 mb-4 text-text-2">{grp.name}</h3>}
          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 d:grid-cols-3">
            {grp.entries.map(({ g, i }) => (
              <li key={g.image}>
                <button
                  type="button"
                  onClick={(e) => open(i, e.currentTarget)}
                  aria-label={`${pick(ui.work.openImage)}${g.caption ? `: ${g.caption}` : ''}`}
                  className="glass lift block w-full overflow-hidden rounded-[14px] p-0"
                >
                  <img src={g.image} alt="" width={800} height={450} loading="lazy" decoding="async" className="block aspect-video w-full object-cover object-top" />
                </button>
                {g.caption && <p className="t-meta mt-2 mb-0 text-text-3">{g.caption}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={item?.caption ?? pick(ui.work.sections.gallery.title)}
        onClose={() => {
          setCurrent(null)
          returnTo.current?.focus()
        }}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (!many) return
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {item && (
          <figure className="m-0">
            <img src={item.image} alt={item.caption ?? ''} className="block max-h-[78vh] w-auto max-w-full rounded-2xl" />
            {item.caption && <figcaption className="t-meta mt-3 text-text-2">{item.caption}</figcaption>}
          </figure>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
          {many && current !== null && (
            <>
              <span className="t-meta mr-auto text-text-3" aria-live="polite">
                {fmt(ui.work.imageCount, { n: String(current + 1), total: String(items.length) })}
              </span>
              <button type="button" className="btn btn-pill btn-outline" onClick={() => step(-1)}>
                {pick(ui.work.prevImage)}
              </button>
              <button type="button" className="btn btn-pill btn-outline" onClick={() => step(1)}>
                {pick(ui.work.nextImage)}
              </button>
            </>
          )}
          <form method="dialog">
            <button type="submit" className="btn btn-pill btn-outline" autoFocus>
              {pick(ui.work.closeImage)}
            </button>
          </form>
        </div>
      </dialog>
    </>
  )
}
