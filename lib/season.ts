// Festtage-Zeitraum: dezente Weihnachtsoptik (Schneefall, Festtags-Hinweis) automatisch vom 1. Dezember bis 10. Januar.
// Danach verschwindet alles von selbst, nächstes Jahr kommt es wieder. Nichts im Admin nötig.

import { occasionBySlug } from './occasions'

function swissParts(d: Date) {
  const f = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Zurich', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(d)
  const get = (t: string) => Number(f.find((p) => p.type === t)?.value)
  return { y: get('year'), m: get('month'), day: get('day') }
}

export function isFestive(d = new Date()) {
  const { m, day } = swissParts(d)
  return m === 12 || (m === 1 && day <= 10)
}

/** Hinweis für die Leiste oben und die Startseite – oder null ausserhalb der Saison. */
export function seasonalNote(d = new Date()) {
  const { y, m, day } = swissParts(d)
  if (m === 11 || (m === 12 && day < 15)) {
    const o = occasionBySlug('weihnachtsapero')!
    return { href: `/anlass/${o.slug}`, short: 'Weihnachtsapéro', text: 'Weihnachtsapéro & Firmenessen: letzte Dezember-Termine jetzt anfragen' }
  }
  if ((m === 12 && day >= 15) || m === 1) {
    const year = m === 12 ? y + 1 : y
    const o = occasionBySlug('neujahrsapero')!
    return { href: `/anlass/${o.slug}`, short: `Neujahrsapéro ${year}`, text: `Neujahrsapéro ${year} für Ihr Team: Januar-Termine jetzt reservieren` }
  }
  return null
}
