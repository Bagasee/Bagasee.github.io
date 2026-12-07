import { Fragment } from 'react'
import { skills, ui } from '../lib/content'
import { useT } from '../lib/i18n'

const separators = ['var(--acc)', 'var(--tan)', 'var(--cor)']

export function Marquee() {
  const { pick } = useT()
  const items = skills.marquee
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 gap-10 pr-10">
      {items.map((item, i) => (
        <Fragment key={`${item}-${i}`}>
          <span>{item}</span>
          <span aria-hidden style={{ color: separators[i % separators.length] }}>
            /
          </span>
        </Fragment>
      ))}
    </div>
  )

  return (
    <div
      className="mask-x overflow-hidden border-b border-ol"
      style={{
        background:
          'linear-gradient(90deg, color-mix(in srgb, var(--acc) 9%, var(--lo)), color-mix(in srgb, var(--cor) 7%, var(--lo)))',
      }}
    >
      <h2 className="sr-only">{pick(ui.marquee.label)}</h2>
      <div className="marq mono flex w-max py-[22px] text-sm whitespace-nowrap text-on">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
