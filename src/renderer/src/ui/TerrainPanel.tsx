// Pannello "Terreno": scelta della texture dei pavimenti e colore dello sfondo.
import { TEXTURES, getTextureSwatch } from '../core/textures'
import { useDoc } from '../store/docStore'
import { useUI } from '../store/uiStore'
import { ColorInput } from './controls'
import { t } from '../i18n'

export function TerrainPanel() {
  const textureId = useUI((s) => s.textureId)
  const setTexture = useUI((s) => s.setTexture)
  const bg = useDoc((s) => s.doc.background)
  return (
    <div className="panel-body">
      <h4>{t('Texture del pavimento')}</h4>
      <div className="tex-grid">
        {TEXTURES.map((tx) => (
          <button key={tx.id} className={'tex' + (textureId === tx.id ? ' active' : '')} onClick={() => setTexture(tx.id)} title={t(tx.name)} data-testid={`tex-${tx.id}`}>
            <img src={getTextureSwatch(tx.id, 64)} alt={t(tx.name)} width={56} height={56} />
            <span>{t(tx.name)}</span>
          </button>
        ))}
      </div>
      <p className="hint">{t('Scegli una texture e usa gli strumenti Pennello, Secchiello, Rettangolo o Poligono nella barra a sinistra.')}</p>
      <h4>{t('Sfondo della mappa')}</h4>
      <div className="row">
        <ColorInput value={bg} onCommit={(c) => useDoc.getState().change((d) => { d.background = c })} title={t('Colore delle caselle senza pavimento')} />
        <span className="hint">{t('Colore delle caselle senza pavimento.')}</span>
      </div>
    </div>
  )
}
