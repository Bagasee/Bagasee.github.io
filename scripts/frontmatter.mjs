// Reads the YAML frontmatter of a content file (content/projects/<slug>.md). The files have no body.
import { parse } from 'yaml'

export function readFrontmatter(source, file = 'file') {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/.exec(source)
  if (!match) throw new Error(`${file}: no YAML frontmatter between --- lines`)
  const data = parse(match[1]) ?? {}
  if (typeof data !== 'object' || Array.isArray(data)) throw new Error(`${file}: frontmatter is not an object`)
  return data
}
