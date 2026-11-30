// Barra degli strumenti verticale a sinistra.
import { useUI, type ToolId } from '../store/uiStore'
import { Icon } from './Icons'
import { t, tk } from '../i18n'

interface ToolDef {
  id: ToolId
  icon: string
  label: string
  key?: string
}

const GROUPS: { title: string; tools: ToolDef[] }[] = [
  {
    title: 'Selezione',
    tools: [
      { id: 'select', icon: 'select', label: tk('Selezione e spostamento'), key: 'V' },
      { id: 'hand', icon: 'hand', label: tk('Mano: sposta la vista (anche Spazio + trascina)'), key: 'H' }
    ]
  },
  {
    title: 'Pavimenti',
    tools: [
      { id: 'brush', icon: 'brush', label: tk('Pennello pavimento'), key: 'B' },
      { id: 'bucket', icon: 'bucket', label: tk('Secchiello: riempie una stanza (si ferma ai muri)'), key: 'F' },
      { id: 'rect', icon: 'rect', label: tk('Rettangolo di pavimento'), key: 'R' },
      { id: 'poly', icon: 'poly', label: tk('Poligono di pavimento (Invio o doppio clic per chiudere)'), key: 'P' },
      { id: 'floorErase', icon: 'eraser', label: tk('Gomma pavimento'), key: 'E' }
    ]
  },
  {
    title: 'Muri',
    tools: [
      { id: 'wallLine', icon: 'wall', label: tk('Muro: trascina lungo la griglia'), key: 'W' },
      { id: 'wallRect', icon: 'wallRect', label: tk('Muri di una stanza rettangolare'), key: 'Q' },
      { id: 'opening', icon: 'door', label: tk('Porte, finestre, grate e passaggi: clicca su un muro'), key: 'D' },
      { id: 'wallErase', icon: 'wallErase', label: tk('Gomma muri'), key: 'X' }
    ]
  },
  {
    title: 'Annotazioni',
    tools: [
      { id: 'text', icon: 'text', label: tk('Testo / etichetta'), key: 'T' },
      { id: 'note', icon: 'note', label: tk('Nota del Master (non compare ai giocatori)'), key: 'M' },
      { id: 'arrow', icon: 'arrow', label: tk('Freccia'), key: 'A' },
      { id: 'number', icon: 'number', label: tk('Numero stanza (automatico)'), key: 'N' }
    ]
  }
]

export const TOOL_KEYS: Record<string, ToolId> = Object.fromEntries(
  GROUPS.flatMap((g) => g.tools).filter((t) => t.key).map((t) => [t.key!.toLowerCase(), t.id])
)

export function Toolbar() {
  const tool = useUI((s) => s.tool)
  const setTool = useUI((s) => s.setTool)
  return (
    <div className="toolbar">
      {GROUPS.map((g) => (
        <div className="tool-group" key={g.title}>
          {g.tools.map((td) => (
            <button
              key={td.id}
              className={'tool-btn' + (tool === td.id ? ' active' : '')}
              title={`${t(td.label)}${td.key ? ` [${td.key}]` : ''}`}
              data-testid={`tool-${td.id}`}
              onClick={() => setTool(td.id)}
            >
              <Icon name={td.icon} size={20} />
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
