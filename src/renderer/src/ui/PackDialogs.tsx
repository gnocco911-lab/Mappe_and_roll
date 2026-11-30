// Pacchetti di elementi: creazione (da condividere gratuitamente) e riepilogo dopo l'importazione.
import { useMemo, useState } from 'react'
import { useLibrary, exportLibrary } from '../io/library'
import { usePackNotice } from '../io/packs'
import { useUI } from '../store/uiStore'
import { LIBRARY_FILTER, saveFileAs } from '../io/platform'
import { AUTHOR, SUPPORT_URL, isSupportLink } from '../../../shared/support'
import { Modal } from './Modal'
import { SupportNote } from './Support'
import { t } from '../i18n'

export function CreatePackDialog() {
  const close = () => useUI.getState().openDialog(null)
  const items = useLibrary((s) => s.items)
  const cats = useMemo(() => {
    const m = new Map<string, number>()
    for (const a of items) m.set(a.category, (m.get(a.category) ?? 0) + 1)
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]))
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
    const file = (name.trim() || t('pacchetto')).replace(/[\\/:*?"<>|]+/g, '_')
    const path = await saveFileAs(`${file}.dndlib`, bytes, [LIBRARY_FILTER], 'application/zip')
    if (path) {
      useUI.getState().showToast(t('Pacchetto creato con {n} elementi', { n: selected.length }))
      close()
    }
  }

  const stop = (e: React.KeyboardEvent) => e.stopPropagation()
  return (
    <Modal title={t('Crea un pacchetto da condividere')} onClose={close} width={620}
      footer={<><button className="btn" onClick={close}>{t('Annulla')}</button><button className="btn primary" disabled={!name.trim() || !selected.length || !linkOk} onClick={create} data-testid="pack-create">{t('Crea pacchetto')}</button></>}>
      {!items.length ? (
        <p className="hint">{t('La tua libreria personale è vuota: importa prima qualche immagine (scheda Libreria → La mia libreria).')}</p>
      ) : (
        <>
          <p className="hint">{t('Raccogli i tuoi elementi in un file .dndlib da regalare ad amici o pubblicare (per esempio su itch.io, gratis). Chi lo importa vede il nome del pacchetto, l\'autore e, se vuoi, il tuo link per le donazioni.')}</p>
          <div className="form-grid">
            <label>{t('Nome del pacchetto')}</label>
            <input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={stop} placeholder={t('es. Mostri della palude')} data-testid="pack-name" />
            <label>{t('Autore')}</label>
            <input value={author} onChange={(e) => setAuthor(e.target.value)} onKeyDown={stop} placeholder={t('il tuo nome o soprannome')} />
            <label>{t('Descrizione')}</label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} onKeyDown={stop} placeholder={t('cosa contiene, per quale avventura è pensato…')} />
            <label>{t('Versione')}</label>
            <input value={version} onChange={(e) => setVersion(e.target.value)} onKeyDown={stop} style={{ width: 90 }} />
            <label>{t('Link per donazioni')}</label>
            <div className="col">
              <input value={supportUrl} onChange={(e) => setSupportUrl(e.target.value)} onKeyDown={stop} placeholder="https://paypal.me/tuonome (facoltativo)" />
              {!linkOk && <span className="hint warn">{t('Sono accettati solo link https di PayPal, Ko-fi, Buy Me a Coffee, Patreon, Liberapay o itch.io.')}</span>}
            </div>
            <label>{t('Categorie incluse')}</label>
            <div className="col">
              {cats.map(([c, n]) => (
                <label key={c} className="toggle"><input type="checkbox" checked={chosen.has(c)} onChange={() => toggle(c)} /><span>{c} ({n})</span></label>
              ))}
            </div>
          </div>
          <div className="info-box">{t('Il pacchetto conterrà {n} elementi. Condividi solo immagini create da te o che hai il diritto di distribuire.', { n: selected.length })}</div>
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
    <Modal title={p ? t('Pacchetto importato: {name}', { name: p.name }) : t('Libreria importata')} onClose={close} width={480}
      footer={<button className="btn primary" onClick={close} data-testid="pack-imported-ok">{t('OK')}</button>}>
      <p>{notice.count === 1 ? t('1 elemento aggiunto alla tua libreria (scheda Libreria → La mia libreria).') : t('{n} elementi aggiunti alla tua libreria (scheda Libreria → La mia libreria).', { n: notice.count })}</p>
      {p && (
        <div className="pack-info">
          {p.author && <div><span className="hint">{t('Autore:')}</span> {p.author}</div>}
          {p.version && <div><span className="hint">{t('Versione:')}</span> {p.version}</div>}
          {p.description && <p className="pack-desc">{p.description}</p>}
          <p className="hint">{t('Puoi cercare questi elementi scrivendo “{q}” nella ricerca della libreria.', { q: p.name.toLowerCase() })}</p>
        </div>
      )}
      {p?.supportUrl && <SupportNote url={p.supportUrl} who={p.author ? t("l'autore ({name})", { name: p.author }) : t("l'autore")} />}
    </Modal>
  )
}
