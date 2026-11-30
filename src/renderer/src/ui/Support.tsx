// Pulsante e testi per sostenere il progetto con una donazione volontaria.
import { SUPPORT_URL, isSupportLink } from '../../../shared/support'
import { openSupportLink } from '../io/platform'
import { Icon } from './Icons'

export const hasSupportLink = () => isSupportLink(SUPPORT_URL)

/** Pulsante "Sostieni" della barra in alto (nascosto se il link non è impostato). */
export function SupportButton() {
  if (!hasSupportLink()) return null
  return (
    <button className="top-btn support" onClick={() => void openSupportLink(SUPPORT_URL)} title="L'app è gratuita: se ti è utile puoi offrire un caffè all'autore" data-testid="top-support">
      <Icon name="heart" size={18} /><span>Sostieni</span>
    </button>
  )
}

/** Breve invito, usato dopo un'esportazione e nella finestra Informazioni. */
export function SupportNote({ url = SUPPORT_URL, who = 'il progetto' }: { url?: string; who?: string }) {
  if (!isSupportLink(url)) return null
  return (
    <div className="support-note">
      <Icon name="heart" size={16} />
      <span>Ti è utile? È gratis per tutti: se vuoi, puoi sostenere {who} con una donazione libera.</span>
      <button className="btn small support" onClick={() => void openSupportLink(url)} data-testid="support-note-btn">Sostieni</button>
    </div>
  )
}
