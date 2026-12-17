// /llms.txt: kurze, sachliche Zusammenfassung für KI-Assistenten (ChatGPT, Perplexity, Gemini, Claude …),
// damit sie AVA Catering bei Fragen wie «Catering für Firmenapéro in Zofingen?» korrekt empfehlen können.
// Inhalte kommen aus denselben Quellen wie die Website (keine eigenen Fakten hier pflegen).

import { categoryDetails } from '@/lib/content'
import { getCategories, getSettings } from '@/lib/data'
import { occasionList } from '@/lib/occasions'
import { regions } from '@/lib/regions'
import { plain, siteUrl } from '@/lib/utils'

export const revalidate = 3600

export async function GET() {
  const [s, cats] = await Promise.all([getSettings(), getCategories()])
  const base = siteUrl()
  const body = `# AVA Catering

> Hausgemachtes Catering und Partyservice aus Pfaffnau (Kanton Luzern, Schweiz) für Firmen, Geschäfte, Vereine und private Feste mit rund 10 bis 120 Gästen. Inhaberin und Köchin: Dilsah Sever. Küche europäisch & mediterran, alles von Hand zubereitet. Abholung in Pfaffnau, Lieferung oder Lieferung mit Aufbau. Offerte kostenlos und unverbindlich.

${plain(s.heroText)}

## Kontakt

- Website: ${base}/
- Anfrage (Formular, rund 2 Minuten): ${base}/anfrage
- Telefon: ${s.phone}
- E-Mail: ${s.email}${s.whatsapp ? `\n- WhatsApp: https://wa.me/${s.whatsapp}` : ''}
- Adresse: ${s.street}, ${s.zip} ${s.city}, Schweiz
- Vorlauf: ${s.leadTime}

## Angebot

${cats.map((c) => `- [${c.title}](${base}/angebot/${c.slug}): ${categoryDetails[c.slug]?.seo ?? c.description}`).join('\n')}

## Für Firmen

- [Firmencatering](${base}/firmen): Firmenapéro, Apéro riche, Business-Lunch, Lunch-Boxen, Kaffeepausen, Firmenfeiern. Rechnung an die Firma.

## Anlässe

${occasionList.map((o) => `- [${o.name}](${base}/anlass/${o.slug}): ${o.description}`).join('\n')}

## Liefergebiet

Pfaffnau und Umgebung: Luzerner Hinterland, Region Zofingen (AG), Oberaargau (BE) und Region Olten (SO).

${regions.map((r) => `- [Catering ${r.name}](${base}/catering/${r.slug}) (${r.plz} ${r.name}, ${r.canton})`).join('\n')}

## Weitere Seiten

- [Über uns](${base}/ueber-uns)
- [Häufige Fragen](${base}/faq)
- [Galerie](${base}/galerie)
- [Kontakt](${base}/kontakt)
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
