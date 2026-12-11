import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { LanguageProvider } from './lib/i18n'
import { ThemeProvider } from './lib/theme'
import { metaFor, pagePaths } from './pages/routes'
import { PageApp } from './pages/PageApp'

/** Build-time entry: scripts/prerender.mjs renders every page in pagePaths to static HTML. */
export const paths = pagePaths

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <ThemeProvider>
        <LanguageProvider>
          <PageApp path={path} />
        </LanguageProvider>
      </ThemeProvider>
    </StrictMode>,
  )
}

export { metaFor }
