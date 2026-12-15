import { otherProjects, ui } from '../lib/content'
import { useT } from '../lib/i18n'
import { ProjectFolder } from './ProjectFolder'
import { Reveal } from './ui/Reveal'

/** Visible projects that are not featured, numbered on from the selected ones. */
export function OtherProjects({ startIndex }: { startIndex: number }) {
  const { pick, fmt } = useT()
  if (otherProjects.length === 0) return null
  return (
    <div className="relative mt-28 d:mt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[40%] left-1/2 -z-10 h-[800px] w-[1200px] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent-2)_calc(16%*var(--orb)),transparent),transparent)]"
      />
      <Reveal className="flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
        <h3 id="other-title" className="t-more m-0 text-strong">
          {pick(ui.sections.more.title)} <span className="text-accent">{pick(ui.sections.more.titleAccent)}</span>
        </h3>
        <p className="m-0 font-mono text-[12px] leading-[normal] text-text-3">{fmt(ui.sections.more.note, { n: otherProjects.length })}</p>
      </Reveal>
      <ol aria-labelledby="other-title" className="m-0 mt-12 grid list-none grid-cols-1 gap-x-10 gap-y-16 p-0 min-[641px]:grid-cols-2 min-[981px]:mt-16 min-[981px]:grid-cols-3">
        {otherProjects.map((p, i) => (
          <Reveal as="li" key={p.slug} className="rv-glass">
            <ProjectFolder project={p} number={startIndex + i + 1} />
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
