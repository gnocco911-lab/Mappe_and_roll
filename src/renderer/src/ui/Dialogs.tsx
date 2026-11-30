// Finestre di dialogo semplici: conferma, nuova mappa, impostazioni mappa, scorciatoie, informazioni.
import { useState } from 'react'
import { useConfirm } from '../store/confirmStore'
import { useDoc } from '../store/docStore'
import { useUI } from '../store/uiStore'
import { newDoc } from '../core/defaults'
import { TEMPLATES } from '../core/templates'
import { loadDocument, confirmDiscard, runAction } from '../actions'
import type { GridType } from '../types'
import { Modal } from './Modal'
import { ColorInput, NumInput } from './controls'
import { SupportNote } from './Support'
import { fmtDistance, fmtNum, fmtPrint, t, tk } from '../i18n'

export function ConfirmHost() {
  const req = useConfirm((s) => s.req)
  const answer = useConfirm((s) => s.answer)
  if (!req) return null
  const cancelId = req.buttons.find((b) => b.id === 'cancel' || b.id === 'no')?.id ?? req.buttons[req.buttons.length - 1].id
  return (
    <Modal title={req.title} onClose={() => answer(cancelId)} width={440}
      footer={req.buttons.map((b) => (
        <button key={b.id} className={'btn ' + (b.kind ?? 'normal')} onClick={() => answer(b.id)} autoFocus={b.kind === 'primary'}>{b.label}</button>
      ))}>
      <p>{req.message}</p>
    </Modal>
  )
}

const TEMPLATE_ICONS: Record<string, string> = { vuota: '▢', stanza: '🏛', caverna: '⛰', taverna: '🍺', foresta: '🌲', strada: '🛤' }

export function NewMapDialog() {
  const close = () => useUI.getState().openDialog(null)
  const [tpl, setTpl] = useState('stanza')
  const [cols, setCols] = useState(30)
  const [rows, setRows] = useState(20)
  const [grid, setGrid] = useState<GridType>('square')
  const [name, setName] = useState('')
  const tplInfo = TEMPLATES.find((x) => x.id === tpl)!
  const blank = tpl === 'vuota'

  const create = async () => {
    if (!(await confirmDiscard())) return
    let doc = tplInfo.build()
    if (blank) doc = newDoc({ cols, rows, gridType: grid, name: name || t('Nuova mappa') })
    else if (name) doc.name = name
    if (!blank && grid === 'hex') useUI.getState().showToast(t('I modelli sono per griglia quadrata: usa "Mappa vuota" per una griglia esagonale.'))
    loadDocument(doc)
    close()
  }

  return (
    <Modal title={t('Nuova mappa')} onClose={close} width={640}
      footer={<><button className="btn" onClick={close}>{t('Annulla')}</button><button className="btn primary" onClick={create} data-testid="create-map">{t('Crea mappa')}</button></>}>
      <div className="tpl-grid">
        {TEMPLATES.map((x) => (
          <button key={x.id} className={'tpl' + (tpl === x.id ? ' active' : '')} onClick={() => setTpl(x.id)} data-testid={`tpl-${x.id}`}>
            <span className="tpl-icon">{TEMPLATE_ICONS[x.id]}</span>
            <b>{t(x.name)}</b>
            <small>{t(x.description)}</small>
          </button>
        ))}
      </div>
      <div className="form-grid">
        <label>{t('Nome')}</label>
        <input value={name} placeholder={t(tplInfo.name)} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.stopPropagation()} />
        {blank && (
          <>
            <label>{t('Dimensione (caselle)')}</label>
            <div className="row">
              <NumInput value={cols} min={4} max={200} step={1} decimals={0} onCommit={setCols} /> ×
              <NumInput value={rows} min={4} max={200} step={1} decimals={0} onCommit={setRows} />
              <span className="hint">{t('es. 30×20 = 45×30 m = 76×51 cm in stampa')}</span>
            </div>
            <label>{t('Griglia')}</label>
            <div className="seg">
              <button className={grid === 'square' ? 'active' : ''} onClick={() => setGrid('square')}>{t('Quadrata')}</button>
              <button className={grid === 'hex' ? 'active' : ''} onClick={() => setGrid('hex')}>{t('Esagonale')}</button>
            </div>
          </>
        )}
      </div>
      <SupportNote />
    </Modal>
  )
}

export function MapSettingsDialog() {
  const close = () => useUI.getState().openDialog(null)
  const doc = useDoc((s) => s.doc)
  const change = useDoc((s) => s.change)
  return (
    <Modal title={t('Impostazioni mappa')} onClose={close} width={520} footer={<button className="btn primary" onClick={close}>{t('Fatto')}</button>}>
      <div className="form-grid">
        <label>{t('Nome')}</label>
        <input value={doc.name} onChange={(e) => change((d) => { d.name = e.target.value })} onKeyDown={(e) => e.stopPropagation()} />
        <label>{t('Dimensione (caselle)')}</label>
        <div className="row">
          <NumInput value={doc.cols} min={2} max={300} step={1} decimals={0} onCommit={(v) => change((d) => { d.cols = Math.round(v) })} /> ×
          <NumInput value={doc.rows} min={2} max={300} step={1} decimals={0} onCommit={(v) => change((d) => { d.rows = Math.round(v) })} />
          <span className="hint">{fmtDistance(doc.cols)} × {fmtDistance(doc.rows)} · {t('{w} × {h} in stampa', { w: fmtPrint(doc.cols), h: fmtPrint(doc.rows) })}</span>
        </div>
        <label>{t('Tipo di griglia')}</label>
        <div className="seg">
          <button className={doc.gridType === 'square' ? 'active' : ''} onClick={() => doc.gridType !== 'square' && change((d) => { d.gridType = 'square'; d.walls = {} })}>{t('Quadrata')}</button>
          <button className={doc.gridType === 'hex' ? 'active' : ''} onClick={() => doc.gridType !== 'hex' && change((d) => { d.gridType = 'hex'; d.walls = {} })}>{t('Esagonale')}</button>
        </div>
        <label />
        <span className="hint">{t('Cambiando tipo di griglia i muri già disegnati vengono rimossi (annullabile).')}</span>
        <label>{t('Griglia visibile')}</label>
        <input type="checkbox" checked={doc.grid.visible} onChange={(e) => change((d) => { d.grid.visible = e.target.checked })} />
        <label>{t('Colore griglia')}</label>
        <ColorInput value={doc.grid.color} onCommit={(c) => change((d) => { d.grid.color = c })} />
        <label>{t('Spessore linee')}</label>
        <div className="row">
          <input type="range" min={0.5} max={6} step={0.25} value={doc.grid.width} onChange={(e) => change((d) => { d.grid.width = Number(e.target.value) })} />
          <span className="hint">{fmtNum(doc.grid.width, 2)}</span>
        </div>
        <label>{t('Opacità griglia')}</label>
        <div className="row">
          <input type="range" min={0.05} max={1} step={0.05} value={doc.grid.opacity} onChange={(e) => change((d) => { d.grid.opacity = Number(e.target.value) })} />
          <span className="hint">{Math.round(doc.grid.opacity * 100)}%</span>
        </div>
        <label>{t('Sfondo')}</label>
        <ColorInput value={doc.background} onCommit={(c) => change((d) => { d.background = c })} />
      </div>
      <p className="hint scale-note">{t('Scala: 1 casella = 1,5 m (5 ft) = 2,54 cm in stampa, adatta a miniature da 25–28 mm.')}</p>
    </Modal>
  )
}

const SHORTCUTS: [string, string][] = [
  ['Ctrl/⌘ + N', tk('Nuova mappa')], ['Ctrl/⌘ + O', tk('Apri')], ['Ctrl/⌘ + S', tk('Salva')], [tk('Ctrl/⌘ + Maiusc + S'), tk('Salva con nome')],
  ['Ctrl/⌘ + E', tk('Esporta / stampa')], ['Ctrl/⌘ + Z', tk('Annulla')], [tk('Ctrl/⌘ + Maiusc + Z  o  Ctrl + Y'), tk('Ripeti')],
  ['Ctrl/⌘ + C / X / V', tk('Copia / taglia / incolla')], ['Ctrl/⌘ + D', tk('Duplica')], ['Ctrl/⌘ + A', tk('Seleziona tutto')],
  [tk('Canc / Backspace'), tk('Elimina la selezione')], [tk('Frecce'), tk('Sposta di 1 casella (Maiusc: 0,1)')],
  [tk('[  e  ]'), tk('Ruota di 90° a sinistra / destra')], [tk('Maiusc + H / V'), tk('Ribalta orizzontale / verticale')],
  [tk('Spazio + trascina'), tk('Sposta la vista')], [tk('Rotellina'), tk('Zoom')], ['Ctrl/⌘ + 0', tk('Adatta alla finestra')], ['Ctrl/⌘ + + / −', tk('Zoom')],
  ['G', tk('Mostra/nascondi griglia')], ['Esc', tk('Annulla l\'operazione / torna alla selezione')],
  ['V · H', tk('Selezione · Mano')], ['B · F · R · P · E', tk('Pennello · Secchiello · Rettangolo · Poligono · Gomma')],
  ['W · Q · D · X', tk('Muro · Stanza · Porte/finestre · Gomma muri')], ['T · M · A · N', tk('Testo · Nota Master · Freccia · Numero stanza')]
]

export function ShortcutsDialog() {
  const close = () => useUI.getState().openDialog(null)
  return (
    <Modal title={t('Scorciatoie da tastiera')} onClose={close} width={560} footer={<button className="btn primary" onClick={close}>{t('Chiudi')}</button>}>
      <table className="kbd-table"><tbody>
        {SHORTCUTS.map(([k, d]) => <tr key={k}><td><kbd>{t(k)}</kbd></td><td>{t(d)}</td></tr>)}
      </tbody></table>
    </Modal>
  )
}

export function AboutDialog() {
  const close = () => useUI.getState().openDialog(null)
  return (
    <Modal title={t('Mappe and Roll')} onClose={close} width={520} footer={<button className="btn primary" onClick={close}>{t('Chiudi')}</button>}>
      <p>{t('Editor gratuito di mappe tattiche per giochi di ruolo fantasy (compatibile con la 5ª edizione), da stampare in scala reale e usare al tavolo con le miniature.')}</p>
      <ul className="plain">
        <li>{t('1 casella = 1,5 m (5 ft) = 2,54 cm in stampa.')}</li>
        <li>{t('Funziona completamente offline: nessun account, nessun abbonamento, nessuna chiamata a servizi online.')}</li>
        <li>{t('Tutte le texture e gli elementi integrati sono generati dal programma: nessun problema di licenza.')}</li>
      </ul>
      <div className="feedback-row">
        <button className="btn small" onClick={() => runAction('help.bug')} data-testid="about-bug">🐞 {t('Segnala un problema')}</button>
        <button className="btn small" onClick={() => runAction('help.idea')} data-testid="about-idea">💡 {t('Suggerisci un\'idea')}</button>
      </div>
      <p className="hint">{t('Per segnalare serve un account GitHub gratuito. Scrivi pure in italiano o in inglese.')}</p>
      <SupportNote />
      <p className="hint">{t('Versione dell\'app: {v}', { v: __APP_VERSION__ })} · {t('Creato da Fiume1991. Software libero con licenza MIT. Costruito con Electron, React, Konva, pdf-lib, fflate, zustand e immer (tutti open source con licenza permissiva).')}</p>
    </Modal>
  )
}
