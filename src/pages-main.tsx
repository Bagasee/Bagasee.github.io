import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fonts'
import './styles/index.css'
import { LanguageProvider } from './lib/i18n'
import { ThemeProvider } from './lib/theme'
import { PageApp } from './pages/PageApp'

// The prerendered HTML is there for crawlers and first paint; the browser renders again
// with the visitor's saved language and theme.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <PageApp path={window.location.pathname} />
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
)
