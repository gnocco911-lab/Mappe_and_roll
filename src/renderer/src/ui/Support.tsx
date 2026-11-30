// Pulsante e testi per sostenere il progetto con una donazione volontaria.
import { SUPPORT_URL, isSupportLink } from '../../../shared/support'
import { openSupportLink } from '../io/platform'
import { Icon } from './Icons'
import { t, tk } from '../i18n'

export const hasSupportLink = () => isSupportLink(SUPPORT_URL)

const TIP = tk("L'app è gratuita per tutti: se ti è utile puoi fare una donazione libera all'autore (si apre PayPal nel browser)")

/** Pulsante "Dona" della barra in alto, sempre visibile (nascosto solo se il link non è impostato). */
export function SupportButton() {
  if (!hasSupportLink()) return null
  return (
    <button className="top-btn donate" onClick={() => void openSupportLink(SUPPORT_URL)} title={t(TIP)} data-testid="top-support">
      <Icon name="heart" size={17} /><span>{t('Dona')}</span>
    </button>
  )
}

/** Voce fissa nella barra di stato in basso. */
export function SupportStatusLink() {
  if (!hasSupportLink()) return null
  return (
    <button className="status-donate" onClick={() => void openSupportLink(SUPPORT_URL)} title={t(TIP)} data-testid="status-support">
      <Icon name="heart" size={13} /> {t("Ti piace l'app? Dona")}
    </button>
  )
}

/** Breve invito, usato dopo un'esportazione e nella finestra Informazioni. */
export function SupportNote({ url = SUPPORT_URL, who = t('il progetto') }: { url?: string; who?: string }) {
  if (!isSupportLink(url)) return null
  return (
    <div className="support-note">
      <Icon name="heart" size={16} />
      <span>{t('Ti è utile? È gratis per tutti: se vuoi, puoi sostenere {who} con una donazione libera.', { who })}</span>
      <button className="btn small support" onClick={() => void openSupportLink(url)} data-testid="support-note-btn">{t('♥ Dona')}</button>
    </div>
  )
}
