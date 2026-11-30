// Testi del menu nativo (processo principale) nelle due lingue.
export type MenuLang = 'it' | 'en'

const EN: Record<string, string> = {
  Informazioni: 'About',
  Nascondi: 'Hide',
  Esci: 'Quit',
  File: 'File',
  'Nuova mappa…': 'New map…',
  'Apri…': 'Open…',
  Salva: 'Save',
  'Salva con nome…': 'Save as…',
  'Importa immagini nella libreria…': 'Import images into the library…',
  'Esporta / Stampa…': 'Export / Print…',
  'Generatore casuale…': 'Random generator…',
  'Token di carta da ritagliare…': 'Paper minis to cut out…',
  'Impostazioni mappa…': 'Map settings…',
  Modifica: 'Edit',
  Annulla: 'Undo',
  Ripeti: 'Redo',
  Taglia: 'Cut',
  Copia: 'Copy',
  Incolla: 'Paste',
  Duplica: 'Duplicate',
  'Seleziona tutto': 'Select all',
  Visualizza: 'View',
  Ingrandisci: 'Zoom in',
  Riduci: 'Zoom out',
  'Adatta alla finestra': 'Fit to window',
  'Mostra / nascondi griglia': 'Show / hide grid',
  'Aggancio alla griglia': 'Snap to grid',
  'Schermo intero': 'Full screen',
  'Strumenti sviluppatore': 'Developer tools',
  Aiuto: 'Help',
  "♥ Dona (l'app è gratuita)…": '♥ Donate (the app is free)…',
  'Scorciatoie da tastiera': 'Keyboard shortcuts',
  'Lingua / Language': 'Language / Lingua',
  'Segnala un problema…': 'Report a problem…',
  "Suggerisci un'idea…": 'Suggest an idea…'
}

export function menuText(lang: MenuLang, s: string): string {
  return lang === 'en' ? EN[s] ?? s : s
}
