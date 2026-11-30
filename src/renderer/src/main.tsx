import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { useLang } from './i18n'
import { api } from './io/platform'
import './styles.css'
import { useDoc } from './store/docStore'
import { useUI } from './store/uiStore'

// solo in sviluppo: espone gli archivi di stato per i test automatici
if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).__app = { useDoc, useUI }

// Cambiando lingua l'interfaccia viene ridisegnata da capo (la mappa e gli strumenti restano)
function Root() {
  const lang = useLang((s) => s.lang)
  useEffect(() => {
    document.documentElement.lang = lang
    api()?.setLanguage(lang)
  }, [lang])
  return <App key={lang} />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>
)
