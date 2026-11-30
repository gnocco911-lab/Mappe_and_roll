// Libreria personale di elementi: salvata nel database locale del programma (IndexedDB),
// quindi resta tra una sessione e l'altra, funziona offline e non richiede alcun account.
import { create } from 'zustand'
import { unzipSync, zipSync, strFromU8, strToU8 } from 'fflate'
import type { CustomAsset } from '../types'
import { bytesToDataUrl, dataUrlToBytes, extFromMime } from './bytes'
import { t } from '../i18n'

const DB_NAME = 'dnd-battlemap'
const STORE = 'library'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' })
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function dbAll(): Promise<CustomAsset[]> {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const req = db.transaction(STORE).objectStore(STORE).getAll()
    req.onsuccess = () => resolve(req.result as CustomAsset[])
    req.onerror = () => reject(req.error)
  })
}
async function dbPut(a: CustomAsset): Promise<void> {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(a)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}
async function dbDelete(id: string): Promise<void> {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

interface LibState {
  items: CustomAsset[]
  loaded: boolean
  load: () => Promise<void>
  save: (a: CustomAsset) => Promise<void>
  remove: (id: string) => Promise<void>
}

export const useLibrary = create<LibState>((set, get) => ({
  items: [],
  loaded: false,
  load: async () => {
    try {
      const items = await dbAll()
      items.sort((a, b) => a.name.localeCompare(b.name, 'it'))
      set({ items, loaded: true })
    } catch {
      set({ loaded: true })
    }
  },
  save: async (a) => {
    set((s) => {
      const i = s.items.findIndex((x) => x.id === a.id)
      const items = i >= 0 ? s.items.map((x) => (x.id === a.id ? a : x)) : [...s.items, a]
      items.sort((x, y) => x.name.localeCompare(y.name, 'it'))
      return { items }
    })
    try { await dbPut(a) } catch (e) { console.error('Libreria: salvataggio non riuscito', e) }
    void get
  },
  remove: async (id) => {
    set((s) => ({ items: s.items.filter((x) => x.id !== id) }))
    try { await dbDelete(id) } catch (e) { console.error(e) }
  }
}))

// ----------------------------------------------------------- esporta / importa (pacchetti)

interface LibMeta extends Omit<CustomAsset, 'dataUrl'> { file: string }

/** Informazioni di un pacchetto di elementi da condividere. */
export interface PackInfo {
  name: string
  author: string
  description: string
  version: string
  /** link per sostenere l'autore (solo siti di donazione conosciuti) */
  supportUrl?: string
}

const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '')

/** Crea un file .dndlib: una raccolta di elementi, con le informazioni del pacchetto se indicate. */
export function exportLibrary(items: CustomAsset[], pack?: PackInfo): Uint8Array {
  const files: Record<string, Uint8Array> = {}
  const metas: LibMeta[] = []
  for (const a of items) {
    const { bytes, mime } = dataUrlToBytes(a.dataUrl)
    const file = `images/${a.id}.${extFromMime(mime)}`
    files[file] = bytes
    const { dataUrl: _d, ...rest } = a
    metas.push({ ...rest, file })
  }
  files['library.json'] = strToU8(JSON.stringify({ format: 'dnd-battlemap-library', version: 1, pack: pack ?? null, items: metas }))
  return zipSync(files, { level: 6 })
}

/** Legge un file .dndlib: elementi e (se presenti) informazioni del pacchetto. */
export function parsePack(bytes: Uint8Array): { items: CustomAsset[]; pack: PackInfo | null } {
  const files = unzipSync(bytes)
  const lj = files['library.json']
  if (!lj) throw new Error(t('File non valido: manca library.json'))
  const data = JSON.parse(strFromU8(lj))
  if (data.format !== 'dnd-battlemap-library') throw new Error(t('Questo file non è un pacchetto di questa applicazione.'))
  const out: CustomAsset[] = []
  for (const m of data.items as LibMeta[]) {
    const f = files[m.file]
    if (!f) continue
    const { file: _f, ...rest } = m
    out.push({ ...(rest as Omit<CustomAsset, 'dataUrl'>), dataUrl: bytesToDataUrl(f, m.mime) })
  }
  const p = data.pack
  const pack: PackInfo | null = p && typeof p === 'object'
    ? {
        name: clip(p.name, 80) || t('Pacchetto senza nome'),
        author: clip(p.author, 80),
        description: clip(p.description, 600),
        version: clip(p.version, 20),
        supportUrl: clip(p.supportUrl, 300) || undefined
      }
    : null
  return { items: out, pack }
}

export function parseLibrary(bytes: Uint8Array): CustomAsset[] {
  return parsePack(bytes).items
}
