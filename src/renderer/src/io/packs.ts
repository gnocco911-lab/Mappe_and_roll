// Importazione dei pacchetti di elementi (.dndlib) e avviso "pacchetto importato".
import { create } from 'zustand'
import { parsePack, useLibrary, type PackInfo } from './library'
import { useUI } from '../store/uiStore'
import { LIBRARY_FILTER, pickFiles } from './platform'
import { t } from '../i18n'

interface PackNotice {
  pack: PackInfo | null
  count: number
}

export const usePackNotice = create<{ notice: PackNotice | null; set: (n: PackNotice | null) => void }>((set) => ({
  notice: null,
  set: (notice) => set({ notice })
}))

/** Aggiunge alla libreria personale gli elementi di un pacchetto e mostra il riepilogo. */
export async function importPackBytes(bytes: Uint8Array): Promise<boolean> {
  try {
    const { items, pack } = parsePack(bytes)
    const save = useLibrary.getState().save
    const tag = pack?.name.trim().toLowerCase()
    for (const a of items) {
      // il nome del pacchetto diventa anche un tag: così lo si ritrova con la ricerca
      await save(tag && !a.tags.includes(tag) ? { ...a, tags: [...a.tags, tag] } : a)
    }
    usePackNotice.getState().set({ pack, count: items.length })
    return true
  } catch (e) {
    useUI.getState().showToast(t('Pacchetto non valido:') + ' ' + (e as Error).message)
    return false
  }
}

export async function importPackFromDialog() {
  const files = await pickFiles([LIBRARY_FILTER], true)
  for (const f of files) await importPackBytes(f.data)
}
