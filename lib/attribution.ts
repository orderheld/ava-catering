// Herkunft einer Anfrage: Woher kam die Person auf die Website (Google, Instagram-Werbung, ChatGPT …)?
// Der Browser merkt sich den ersten Besuch (components/site/SourceTracker.tsx) und schickt ihn mit dem Formular mit.
// Gespeichert wird nur eine lesbare Zeile wie «Instagram-Werbung (firmen-neujahr) · Einstieg /firmen», keine IP oder Cookies-ID.

export type Touch = {
  /** utm_source, utm_medium, utm_campaign */
  s?: string
  m?: string
  c?: string
  /** Hostname der verweisenden Seite */
  r?: string
  /** Einstiegsseite (Pfad) */
  p?: string
  /** Klick-IDs von Werbung vorhanden: g = Google Ads, f = Meta (Instagram/Facebook) */
  ad?: 'g' | 'f'
  /** Zeitpunkt (ms) */
  t?: number
}

/** Antwortmöglichkeiten für «Wie sind Sie auf uns aufmerksam geworden?» im Anfrageformular */
export const heardFromOptions = ['Google-Suche', 'Google Maps', 'Instagram', 'ChatGPT / KI', 'Empfehlung', 'Flyer', 'Schon Kunde', 'Anderes'] as const

const cut = (v: unknown, n = 80) => (typeof v === 'string' ? v.replace(/[^\p{L}\p{N} ._\-/:+()]/gu, '').slice(0, n) : undefined)

const paid = (m?: string) => !!m && /(cpc|ppc|paid|ads?|sponsored|display|social_paid|paidsocial)/i.test(m)

function fromUtm(s: string, m?: string) {
  const v = s.toLowerCase()
  if (/^(ig|instagram)/.test(v)) return paid(m) ? 'Instagram-Werbung' : 'Instagram'
  if (/^(fb|facebook|meta)/.test(v)) return paid(m) ? 'Facebook/Instagram-Werbung' : 'Facebook'
  if (/^google/.test(v)) return paid(m) ? 'Google-Werbung' : v.includes('business') || v.includes('gbp') || v.includes('maps') ? 'Google-Unternehmensprofil' : 'Google'
  if (/chatgpt|openai/.test(v)) return 'ChatGPT'
  if (/perplexity/.test(v)) return 'Perplexity'
  if (/flyer|qr/.test(v)) return 'Flyer (QR-Code)'
  if (/whatsapp|wa$/.test(v)) return 'WhatsApp'
  if (/mail|newsletter/.test(v)) return 'E-Mail'
  return s
}

function fromReferrer(host: string) {
  const h = host.toLowerCase().replace(/^www\./, '')
  if (/(^|\.)chatgpt\.com$|chat\.openai\.com$/.test(h)) return 'ChatGPT'
  if (/perplexity\.ai$/.test(h)) return 'Perplexity'
  if (/gemini\.google\.com$/.test(h)) return 'Gemini'
  if (/copilot\.microsoft\.com$/.test(h)) return 'Microsoft Copilot'
  if (/claude\.ai$/.test(h)) return 'Claude'
  if (/(^|\.)google\.[a-z.]+$/.test(h)) return h.startsWith('maps.') ? 'Google Maps' : 'Google-Suche'
  if (/bing\.com$/.test(h)) return 'Bing'
  if (/duckduckgo\.com$/.test(h)) return 'DuckDuckGo'
  if (/(^|\.)instagram\.com$/.test(h)) return 'Instagram'
  if (/(^|\.)facebook\.com$|fb\.me$/.test(h)) return 'Facebook'
  if (/(^|\.)linkedin\.com$|lnkd\.in$/.test(h)) return 'LinkedIn'
  if (/whatsapp\.com$|wa\.me$/.test(h)) return 'WhatsApp'
  if (/local\.ch$/.test(h)) return 'local.ch'
  if (/search\.ch$/.test(h)) return 'search.ch'
  return h
}

/** Macht aus dem mitgeschickten Wert (JSON) eine kurze, lesbare Zeile fürs Admin. */
export function describeSource(raw: unknown): string | null {
  if (typeof raw !== 'string' || !raw || raw.length > 1000) return null
  let t: Touch
  try {
    t = JSON.parse(raw)
  } catch {
    return null
  }
  if (!t || typeof t !== 'object') return null
  const s = cut(t.s, 60)
  const m = cut(t.m, 40)
  const c = cut(t.c, 60)
  const r = cut(t.r, 80)
  const p = cut(t.p, 80)
  let label: string
  if (s) label = fromUtm(s, m)
  else if (t.ad === 'g') label = 'Google-Werbung'
  else if (t.ad === 'f') label = 'Instagram/Facebook-Werbung'
  else if (r) label = fromReferrer(r)
  else label = 'Direkt (Link, Lesezeichen oder eingetippt)'
  const parts = [c ? `${label} (${c})` : label]
  if (p && p !== '/') parts.push(`Einstieg ${p}`)
  return parts.join(' · ').slice(0, 200)
}
