// Pacchetti di elementi: creazione (da condividere gratuitamente) e riepilogo dopo l'importazione.
import { useMemo, useState } from 'react'
import { useLibrary, exportLibrary } from '../io/library'
import { usePackNotice } from '../io/packs'
import { useUI } from '../store/uiStore'
import { LIBRARY_FILTER, saveFileAs } from '../io/platform'
import { AUTHOR, SUPPORT_URL, isSupportLink } from '../../../shared/support'
import { Modal } from './Modal'
import { SupportNote } from './Support'

export function CreatePackDialog() {
  const close = () => useUI.getState().openDialog(null)
  const items = useLibrary((s) => s.items)
  const cats = useMemo(() => {
    const m = new Map<string, number>()
    for (const a of items) m.set(a.category, (m.get(a.category) ?? 0) + 1)
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0], 'it'))
  }, [items])
  const [chosen, setChosen] = useState<Set<string>>(() => new Set(cats.map(([c]) => c)))
  const [name, setName] = useState('')
  const [author, setAuthor] = useState(AUTHOR)
  const [description, setDescription] = useState('')
  const [version, setVersion] = useState('1.0')
  const [supportUrl, setSupportUrl] = useState(SUPPORT_URL)
  const selected = items.filter((a) => chosen.has(a.category))
  const linkOk = !supportUrl || isSupportLink(supportUrl)

  const toggle = (c: string) => setChosen((s) => {
    const n = new Set(s)
    if (n.has(c)) n.delete(c)
    else n.add(c)
    return n
  })

  const create = async () => {
    const bytes = exportLibrary(selected, { name: name.trim(), author: author.trim(), description: description.trim(), version: version.trim(), supportUrl: supportUrl.trim() || undefined })
    const file = (name.trim() || 'pacchetto').replace(/[\\/:*?"<>|]+/g, '_')
    const path = await saveFileAs(`${file}.dndlib`, bytes, [LIBRARY_FILTER], 'application/zip')
    if (path) {
      useUI.getState().showToast(`Pacchetto creato con ${selected.length} elementi`)
      close()
    }
  }

  const stop = (e: React.KeyboardEvent) => e.stopPropagation()
  return (
    <Modal title="Crea un pacchetto da condividere" onClose={close} width={620}
      footer={<><button className="btn" onClick={close}>Annulla</button><button className="btn primary" disabled={!name.trim() || !selected.length || !linkOk} onClick={create} data-testid="pack-create">Crea pacchetto</button></>}>
      {!items.length ? (
        <p className="hint">La tua libreria personale è vuota: importa prima qualche immagine (scheda Libreria → La mia libreria).</p>
      ) : (
        <>
          <p className="hint">Raccogli i tuoi elementi in un file <b>.dndlib</b> da regalare ad amici o pubblicare (per esempio su itch.io, gratis). Chi lo importa vede il nome del pacchetto, l'autore e, se vuoi, il tuo link per le donazioni.</p>
          <div className="form-grid">
            <label>Nome del pacchetto</label>
            <input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={stop} placeholder="es. Mostri della palude" data-testid="pack-name" />
            <label>Autore</label>
            <input value={author} onChange={(e) => setAuthor(e.target.value)} onKeyDown={stop} placeholder="il tuo nome o soprannome" />
            <label>Descrizione</label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} onKeyDown={stop} placeholder="cosa contiene, per quale avventura è pensato…" />
            <label>Versione</label>
            <input value={version} onChange={(e) => setVersion(e.target.value)} onKeyDown={stop} style={{ width: 90 }} />
            <label>Link per donazioni</label>
            <div className="col">
              <input value={supportUrl} onChange={(e) => setSupportUrl(e.target.value)} onKeyDown={stop} placeholder="https://paypal.me/tuonome (facoltativo)" />
              {!linkOk && <span className="hint warn">Sono accettati solo link https di PayPal, Ko-fi, Buy Me a Coffee, Patreon, Liberapay o itch.io.</span>}
            </div>
            <label>Categorie incluse</label>
            <div className="col">
              {cats.map(([c, n]) => (
                <label key={c} className="toggle"><input type="checkbox" checked={chosen.has(c)} onChange={() => toggle(c)} /><span>{c} ({n})</span></label>
              ))}
            </div>
          </div>
          <div className="info-box">Il pacchetto conterrà <b>{selected.length}</b> elementi. Condividi solo immagini create da te o che hai il diritto di distribuire.</div>
        </>
      )}
    </Modal>
  )
}

export function PackImportedDialog() {
  const notice = usePackNotice((s) => s.notice)
  const set = usePackNotice((s) => s.set)
  if (!notice) return null
  const close = () => set(null)
  const p = notice.pack
  return (
    <Modal title={p ? `Pacchetto importato: ${p.name}` : 'Libreria importata'} onClose={close} width={480}
      footer={<button className="btn primary" onClick={close} data-testid="pack-imported-ok">OK</button>}>
      <p><b>{notice.count}</b> {notice.count === 1 ? 'elemento aggiunto' : 'elementi aggiunti'} alla tua libreria (scheda Libreria → La mia libreria).</p>
      {p && (
        <div className="pack-info">
          {p.author && <div><span className="hint">Autore:</span> {p.author}</div>}
          {p.version && <div><span className="hint">Versione:</span> {p.version}</div>}
          {p.description && <p className="pack-desc">{p.description}</p>}
          <p className="hint">Puoi cercare questi elementi scrivendo “{p.name.toLowerCase()}” nella ricerca della libreria.</p>
        </div>
      )}
      {p?.supportUrl && <SupportNote url={p.supportUrl} who={p.author ? `l'autore (${p.author})` : "l'autore"} />}
    </Modal>
  )
}
