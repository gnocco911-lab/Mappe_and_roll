// Collegamenti per sostenere il progetto con una donazione volontaria.
// L'app resta gratuita per tutti: la donazione non sblocca nulla.

/**
 * Il tuo link per le donazioni (per esempio "https://paypal.me/tuonome" oppure "https://ko-fi.com/tuonome").
 * Se è vuoto, il pulsante "Sostieni" non viene mostrato.
 */
export const SUPPORT_URL = 'https://www.paypal.me/fiume1991'

/** Autore dell'app, proposto anche come autore dei nuovi pacchetti. */
export const AUTHOR = 'Fiume1991'

/** Siti di donazione che l'app può aprire nel browser (solo questi, per sicurezza). */
const SUPPORT_HOSTS = ['paypal.me', 'www.paypal.me', 'paypal.com', 'www.paypal.com', 'ko-fi.com', 'www.ko-fi.com', 'buymeacoffee.com', 'www.buymeacoffee.com', 'patreon.com', 'www.patreon.com', 'liberapay.com']

/** true se il link è https e punta a un sito di donazioni conosciuto (o a una pagina itch.io). */
export function isSupportLink(url: string | undefined | null): url is string {
  if (!url) return false
  try {
    const u = new URL(url)
    if (u.protocol !== 'https:' || u.username || u.password) return false
    const host = u.hostname.toLowerCase()
    return SUPPORT_HOSTS.includes(host) || /^[a-z0-9-]+\.itch\.io$/.test(host)
  } catch {
    return false
  }
}
