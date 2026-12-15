/** Top bar of a browser frame: three dots and the address, when there is one. */
export function BrowserBar({ address }: { address: string | null }) {
  return (
    <div className="flex h-8 items-center gap-1.5 px-3 d:h-9 d:gap-2 d:px-3.5">
      {['bg-[var(--accent-fill)]', 'bg-[var(--browser-dot)]', 'bg-[var(--browser-dot)]'].map((c, i) => (
        <span key={i} aria-hidden="true" className={`size-2 shrink-0 rounded-full d:size-2.5 ${c}`} />
      ))}
      {address && (
        <span className="ml-1.5 min-w-0 flex-1 truncate rounded-md bg-[var(--browser-field)] px-3 font-mono text-[11px] leading-5 text-[var(--browser-text)] d:ml-3 d:max-w-96 d:text-xs d:leading-6">{address}</span>
      )}
    </div>
  )
}
