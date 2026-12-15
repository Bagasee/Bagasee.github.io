import { ArrowIcon } from './Icons'
import { Reveal } from './Reveal'

/** Orange panel at the end of a detail page that leads to the next one. */
export function NextCard({ href, label, title, note }: { href: string; label: string; title: string; note?: string }) {
  return (
    <Reveal as="div" className="mt-28 d:mt-[140px]">
      <a href={href} className="studio contact-panel next-case flex items-center justify-between gap-6 rounded-[32px] px-6 py-8 d:px-10 d:py-10">
        <span>
          <span className="t-meta block text-text-2">{label}</span>
          <span className="t-h2-case mt-2 block">{title}</span>
          {note && <span className="t-meta mt-2 block text-text-2">{note}</span>}
        </span>
        <span aria-hidden="true" className="folder-arrow">
          <ArrowIcon size={18} />
        </span>
      </a>
    </Reveal>
  )
}
