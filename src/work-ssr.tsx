import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { LanguageProvider } from './lib/i18n'
import { ThemeProvider } from './lib/theme'
import { metaFor, workPaths } from './work/routes'
import { WorkApp } from './work/WorkApp'

/** Build-time entry: scripts/prerender.mjs renders every /work path to static HTML. */
export const paths = workPaths

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <ThemeProvider>
        <LanguageProvider>
          <WorkApp path={path} />
        </LanguageProvider>
      </ThemeProvider>
    </StrictMode>,
  )
}

export { metaFor }
