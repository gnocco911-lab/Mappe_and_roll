// Traduzioni dell'interfaccia. Il testo italiano è anche la "chiave":
//   t('Nuova mappa')  → "Nuova mappa" in italiano, "New map" in inglese.
// Le parti variabili si scrivono tra graffe: t('Foglio {n} di {tot}', { n: 2, tot: 9 }).
// Le traduzioni inglesi sono in en.ts; un test controlla che non ne manchi nessuna.
import { create } from 'zustand'
import { EN } from './en'

export type Lang = 'it' | 'en'
export const LANGS: { id: Lang; name: string }[] = [
  { id: 'it', name: 'Italiano' },
  { id: 'en', name: 'English' }
]

const STORAGE_KEY = 'mappe-and-roll-lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'it' || saved === 'en') return saved
  } catch {
    /* archivio non disponibile */
  }
  const nav = typeof navigator !== 'undefined' ? navigator.language || '' : ''
  return nav.toLowerCase().startsWith('it') ? 'it' : 'en'
}

let current: Lang = typeof window !== 'undefined' ? initialLang() : 'it'

export const useLang = create<{ lang: Lang; set: (l: Lang) => void }>((set) => ({
  lang: current,
  set: (lang) => {
    current = lang
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignorato */ }
    set({ lang })
  }
}))

export const getLang = (): Lang => current

/** Traduce un testo dell'interfaccia (scritto in italiano) nella lingua attiva. */
export function t(text: string, vars?: Record<string, string | number>): string {
  let s = current === 'en' ? EN[text] ?? text : text
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v))
  return s
}

/** Numero formattato secondo la lingua (virgola in italiano, punto in inglese). */
export function fmtNum(v: number, decimals = 1): string {
  const r = Number(v.toFixed(decimals))
  return current === 'en' ? String(r) : String(r).replace('.', ',')
}

/** Distanza di gioco per un numero di caselle: metri in italiano, piedi in inglese. */
export const fmtDistance = (cells: number) => (current === 'en' ? `${fmtNum(cells * 5)} ft` : `${fmtNum(cells * 1.5)} m`)

/** Misura stampata per un numero di caselle: centimetri in italiano, pollici in inglese. */
export const fmtPrint = (cells: number) => (current === 'en' ? `${fmtNum(cells)} in` : `${fmtNum(cells * 2.54)} cm`)

/** Unità della misura stampata (per "W × H unità"). */
export const printUnit = () => (current === 'en' ? 'in' : 'cm')
export const printValue = (cells: number) => (current === 'en' ? fmtNum(cells) : fmtNum(cells * 2.54))

/** Segna un testo da tradurre più tardi con t() (serve solo al controllo automatico delle traduzioni). */
export const tk = (text: string): string => text
