import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { readFrontmatter } from './scripts/frontmatter.mjs'

/** content/projects/*.md become plain objects at build time; no YAML parser ships to the browser. */
function projectContent(): Plugin {
  return {
    name: 'project-content',
    transform(code, id) {
      if (!/\/content\/projects\/[^/]+\.md$/.test(id.replaceAll('\\', '/'))) return null
      return { code: `export default ${JSON.stringify(readFrontmatter(code, id))}`, map: null }
    },
  }
}

/** In dev, /work, /work/<slug>, /experience, /toolkit and /contact are served by pages.html, like the prerendered pages in production. */
function pageRoutesInDev(): Plugin {
  return {
    name: 'page-routes-dev',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url && /^\/(work|experience|toolkit|contact)(\/[^.?]*)?\/?(\?.*)?$/.test(req.url)) req.url = '/pages.html'
        next()
      })
    },
  }
}

// User site (bagasee.github.io), so the base is the domain root.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), projectContent(), pageRoutesInDev()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
        pages: resolve(import.meta.dirname, 'pages.html'),
      },
    },
  },
})
