/** Loads and decodes an image ahead of time, so showing it later does not wait. Never rejects. */
export function preloadImage(src: string): Promise<void> {
  const img = new Image()
  img.src = src
  return img.decode().catch(() => {})
}
