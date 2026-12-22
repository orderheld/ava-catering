// Saison-Kalender: Das ganze Jahr über wird automatisch der Anlass hervorgehoben, der gerade gefragt ist
// (Leiste oben auf jeder Seite + Saison-Karte auf Start- und Firmenseite). Rechtzeitig vor der Saison,
// damit Kundinnen und Kunden früh reservieren. Nichts im Admin nötig; eine Admin-Ankündigung hat Vorrang.
//
//   1. Okt – 14. Dez   Weihnachtsapéro & Firmenessen
//  15. Dez – 31. Jan   Neujahrsapéro
//   1. Feb – 31. Mär   GV-Saison (Vereinsanlass)
//   1. Apr – 14. Mai   Kommunion & Konfirmation (Familienfest)
//  15. Mai – 31. Aug   Sommerfest & Gartenfest
//   1. – 30. Sep       Seminare & Workshops im Herbst
//
// Die dezente Weihnachtsoptik (Schneefall) gibt es nur vom 1. Dezember bis 10. Januar.

import { occasionBySlug, type Occasion } from './occasions'

function swissParts(d: Date) {
  const f = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Zurich', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(d)
  const get = (t: string) => Number(f.find((p) => p.type === t)?.value)
  return { y: get('year'), m: get('month'), day: get('day') }
}

export function isFestive(d = new Date()) {
  const { m, day } = swissParts(d)
  return m === 12 || (m === 1 && day <= 10)
}

export type SeasonalNote = {
  href: string
  /** Kurzname (Saison-Karte, aria-label) */
  short: string
  /** Text der Leiste oben */
  text: string
  /** Überschrift der Saison-Karte: [normal, kursiv] */
  headline: [string, string]
  /** Kurzer Text der Saison-Karte */
  body: string
  occasion: Occasion
}

function pick(d: Date): { slug: string; short: string; text: string; headline: [string, string]; body: string } {
  const { y, m, day } = swissParts(d)
  if (m === 10 || m === 11 || (m === 12 && day < 15)) {
    return {
      slug: 'weihnachtsapero',
      short: `Weihnachtsapéro ${y}`,
      text: m === 12 ? 'Weihnachtsapéro & Firmenessen: letzte Dezember-Termine jetzt anfragen' : `Weihnachtsapéro ${y} für Team & Kunden: Dezember-Termine jetzt reservieren`,
      headline: ['Danke sagen, mit einem', 'Buffet mit Herz.'],
      body: 'Die Dezember-Abende sind schnell vergeben. Wer jetzt anfragt, bekommt sein Wunschdatum für Weihnachtsapéro oder Firmenessen.',
    }
  }
  if (m === 12 || m === 1) {
    const year = m === 12 ? y + 1 : y
    return {
      slug: 'neujahrsapero',
      short: `Neujahrsapéro ${year}`,
      text: `Neujahrsapéro ${year} für Ihr Team: Januar-Termine jetzt reservieren`,
      headline: ['Das neue Jahr beginnt', 'mit Ihrem Team.'],
      body: 'Im Januar feiern viele Firmen in denselben zwei, drei Wochen. Wer früh anfragt, bekommt sein Wunschdatum.',
    }
  }
  if (m === 2 || m === 3) {
    return {
      slug: 'vereinsanlass',
      short: `GV-Saison ${y}`,
      text: `GV-Saison ${y}: Apéro nach der Generalversammlung jetzt anfragen`,
      headline: ['Nach der GV wird es', 'gemütlich.'],
      body: 'Häppchen und Gebäck, mit denen der offizielle Teil der Generalversammlung gemütlich ausklingt. Für Vereine und Firmen.',
    }
  }
  if (m === 4 || (m === 5 && day < 15)) {
    return {
      slug: 'familienfest',
      short: 'Kommunion & Konfirmation',
      text: `Kommunion & Konfirmation ${y}: Frühlingstermine jetzt reservieren`,
      headline: ['Die ganze Familie an', 'einem Tisch.'],
      body: 'An Frühlingswochenenden mit vielen Kommunionen und Konfirmationen lohnt es sich, früh zu reservieren.',
    }
  }
  if (m >= 5 && m <= 8) {
    return {
      slug: 'sommerfest',
      short: `Sommerfest ${y}`,
      text: `Sommerfest ${y} mit Team oder Familie: Wunschdatum jetzt sichern`,
      headline: ['Der Sommer schmeckt am besten', 'draussen.'],
      body: 'Zwischen Juni und August sind die Samstage schnell vergeben. Sichern Sie sich Ihr Wunschdatum für Gartenfest, Vereinsplausch oder Teamabend.',
    }
  }
  return {
    slug: 'seminar-workshop',
    short: 'Seminare im Herbst',
    text: 'Seminar, Workshop oder Kundenanlass im Herbst: Verpflegung jetzt planen',
    headline: ['Gute Ideen brauchen gutes', 'Essen.'],
      body: 'Lunch-Boxen, Buffet oder Kaffeepause: Verpflegung, die konzentriertes Arbeiten leicht macht. Geliefert in die Region.',
  }
}

/** Saison-Hinweis für die Leiste oben und die Saison-Karte (das ganze Jahr über einer). */
export function seasonalNote(d = new Date()): SeasonalNote | null {
  const p = pick(d)
  const occasion = occasionBySlug(p.slug)
  if (!occasion) return null
  return { href: `/anlass/${occasion.slug}`, short: p.short, text: p.text, headline: p.headline, body: p.body, occasion }
}
