// Pannello "Muri e porte": strumenti per muri, porte, porte segrete, finestre, grate e passaggi,
// con anteprime disegnate, più scale, botole e ponti a portata di mano.
import { useUI, type ToolId } from '../store/uiStore'
import { useDoc } from '../store/docStore'
import { WALL_NAMES, type WallKind } from '../types'
import { wallKindPreview } from '../canvas/MapScene'
import { ELEMENT_BY_ID } from '../elements/registry'
import { BuiltinTile } from './LibraryPanel'
import { Icon } from './Icons'
import { t, tk } from '../i18n'

const WALL_TOOLS: { id: ToolId; icon: string; name: string; text: string; key: string }[] = [
  { id: 'wallLine', icon: 'wall', name: tk('Muro'), text: tk('Trascina lungo le linee della griglia'), key: 'W' },
  { id: 'wallRect', icon: 'wallRect', name: tk('Stanza'), text: tk('Trascina in diagonale: quattro muri in un colpo'), key: 'Q' },
  { id: 'wallErase', icon: 'wallErase', name: tk('Gomma muri'), text: tk('Trascina sui muri da togliere'), key: 'X' }
]

const OPENINGS: { kind: Exclude<WallKind, 'wall'>; text: string }[] = [
  { kind: 'door', text: tk('Porta normale') },
  { kind: 'locked', text: tk('Con lucchetto') },
  { kind: 'secret', text: tk('I giocatori vedono un muro') },
  { kind: 'window', text: tk('Si vede attraverso') },
  { kind: 'grate', text: tk('Sbarre di ferro') },
  { kind: 'passage', text: tk('Apertura senza porta') }
]

const STRUCTURES = ['scale', 'botola', 'ponte']

export function WallsPanel() {
  const tool = useUI((s) => s.tool)
  const setTool = useUI((s) => s.setTool)
  const openingKind = useUI((s) => s.openingKind)
  const setOpeningKind = useUI((s) => s.setOpeningKind)
  const hex = useDoc((s) => s.doc.gridType === 'hex')
  return (
    <div className="panel-body walls-panel">
      <h4>{t('Muri')}</h4>
      <div className="wall-tools">
        {WALL_TOOLS.filter((w) => !(hex && w.id === 'wallRect')).map((w) => (
          <button key={w.id} className={'wall-tool' + (tool === w.id ? ' active' : '')} onClick={() => setTool(w.id)} data-testid={`wp-${w.id}`}>
            <Icon name={w.icon} size={22} />
            <span><b>{t(w.name)}</b> <kbd>{w.key}</kbd><small>{t(w.text)}</small></span>
          </button>
        ))}
      </div>

      <h4>{t('Porte e finestre')}</h4>
      <div className="opening-grid">
        {OPENINGS.map((o) => (
          <button
            key={o.kind}
            className={'opening' + (tool === 'opening' && openingKind === o.kind ? ' active' : '')}
            onClick={() => setOpeningKind(o.kind)}
            data-testid={`wp-${o.kind}`}
          >
            <img src={wallKindPreview(o.kind)} alt="" width={120} height={35} />
            <b>{t(WALL_NAMES[o.kind])}</b>
            <small>{t(o.text)}</small>
          </button>
        ))}
      </div>
      <p className="hint">{t('Scegli il tipo e clicca su un muro della mappa (anche dove il muro non c\'è ancora). Cliccando di nuovo lo stesso tipo torna muro.')}</p>

      <h4>{t('Scale, botole e ponti')}</h4>
      <div className="lib-grid">
        {STRUCTURES.map((id) => ELEMENT_BY_ID[id] && <BuiltinTile key={id} def={ELEMENT_BY_ID[id]} />)}
      </div>
      <p className="hint">{t('Consiglio: disegna i muri, poi usa il Secchiello della scheda Terreno dentro la stanza: il pavimento si ferma ai muri.')}</p>
    </div>
  )
}
