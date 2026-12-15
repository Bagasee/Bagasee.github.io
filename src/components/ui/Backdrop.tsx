/** Four faint guide lines that follow the grid, and two orange lights that drift with scroll. */
export function Backdrop({ orbs = true }: { orbs?: boolean }) {
  return (
    <>
      <div aria-hidden="true" className="guides">
        <div>
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      {orbs && (
        <div aria-hidden="true" className="orbs">
          <div className="orb orb-a" />
          <div className="orb orb-b" />
        </div>
      )}
    </>
  )
}
