import { useId } from 'react'

/** SVG fractal-noise grain overlay. */
export function Grain({ opacity = 0.08, blend = 'overlay', frequency = 0.85 }: { opacity?: number; blend?: 'overlay' | 'multiply'; frequency?: number }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg aria-hidden="true" className="grain" style={{ opacity, mixBlendMode: blend }}>
      <filter id={`grain-${id}`}>
        <feTurbulence type="fractalNoise" baseFrequency={frequency} numOctaves={3} stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#grain-${id})`} />
    </svg>
  )
}
