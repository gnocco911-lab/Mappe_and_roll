import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { EN } from '../src/renderer/src/i18n/en'
import { ELEMENTS, CATEGORIES } from '../src/renderer/src/elements/registry'
import { TEXTURES } from '../src/renderer/src/core/textures'
import { TEMPLATES } from '../src/renderer/src/core/templates'
import { LAYER_NAMES, WALL_NAMES } from '../src/renderer/src/types'

// raccoglie tutti i testi passati a t('…') e tk('…') nei sorgenti dell'interfaccia
function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) return f === 'i18n' ? [] : sourceFiles(p)
    return /\.(ts|tsx)$/.test(f) ? [p] : []
  })
}
function usedTexts(): Set<string> {
  const out = new Set<string>()
  const re = /\btk?\(\s*(['"])((?:\\.|(?!\1).)*)\1/g
  for (const f of sourceFiles(join(__dirname, '../src/renderer/src'))) {
    const src = readFileSync(f, 'utf8')
    for (const m of src.matchAll(re)) out.add(m[2].replace(/\\(['"\\])/g, '$1'))
  }
  return out
}

describe('traduzioni inglesi', () => {
  it('ogni testo usato con t() o tk() ha la traduzione', () => {
    const missing = [...usedTexts()].filter((s) => !(s in EN))
    expect(missing).toEqual([])
  })
  it('nomi di elementi, categorie, texture, modelli, livelli e muri sono tradotti', () => {
    const names = [
      ...ELEMENTS.map((e) => e.name), ...CATEGORIES, ...TEXTURES.map((t) => t.name),
      ...TEMPLATES.flatMap((t) => [t.name, t.description]), ...Object.values(LAYER_NAMES), ...Object.values(WALL_NAMES)
    ]
    expect(names.filter((s) => !(s in EN))).toEqual([])
  })
  it('le parti variabili {…} sono le stesse nelle due lingue', () => {
    const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',')
    const wrong = Object.entries(EN).filter(([it, en]) => vars(it) !== vars(en)).map(([it]) => it)
    expect(wrong).toEqual([])
  })
})
