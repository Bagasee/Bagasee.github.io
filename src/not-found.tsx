import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fonts'
import './styles/index.css'
import NotFound from './NotFound'
import { LanguageProvider } from './lib/i18n'
import { ThemeProvider } from './lib/theme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <NotFound />
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
)
