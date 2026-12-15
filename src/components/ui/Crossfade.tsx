import { useEffect, useRef, useState } from 'react'
import { preloadImage } from '../../lib/preload-image'

const FADE = 600

/**
 * One picture at a time. A new `src` is loaded first, then fades in on top of the old one,
 * which stays fully visible until it is covered: no empty frame in between.
 */
export function Crossfade({ src, alt }: { src: string; alt: string }) {
  const [layers, setLayers] = useState([{ id: 0, src }])
  const count = useRef(0)
  const top = layers[layers.length - 1]

  useEffect(() => {
    if (src === top.src) return
    let current = true
    void preloadImage(src).then(() => {
      if (!current) return
      count.current += 1
      const id = count.current
      setLayers((l) => [...l, { id, src }])
    })
    return () => {
      current = false
    }
  }, [src, top.src])

  // Once the newest layer covers the others, they can go
  useEffect(() => {
    if (layers.length === 1) return
    const timer = setTimeout(() => setLayers((l) => l.slice(-1)), FADE + 50)
    return () => clearTimeout(timer)
  }, [layers])

  return layers.map((l) => (
    <img
      key={l.id}
      src={l.src}
      alt={l === top ? alt : ''}
      aria-hidden={l !== top || undefined}
      width={1600}
      height={900}
      loading={l.id === 0 ? 'lazy' : undefined}
      decoding={l.id === 0 ? 'async' : 'sync'}
      className={l.id === 0 ? 'fade-layer' : 'fade-layer fade-layer-in'}
    />
  ))
}
