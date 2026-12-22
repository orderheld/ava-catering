// Anlass-Seiten (/anlass/[slug]) für die Google-Suche nach dem Anlass statt nach dem Ort
// («Neujahrsapéro Catering», «Catering Geschäftseröffnung», «Partyservice Geburtstag» …).
//
// Jede Seite hat eigene Texte, damit Google sie nicht als Kopien wertet. Keine erfundenen Fakten:
// keine Preise, keine Bewertungen, keine Zusagen, die nicht auch sonst auf der Website stehen.
// Neuer Anlass: Eintrag ergänzen, dann `node scripts/og/og-bilder.cjs` für das Vorschaubild.

import type { FaqItem } from '@/components/site/sections'

export type Occasion = {
  slug: string
  /** Kurzname für Links und Chips */
  name: string
  /** Für wen: steuert Verlinkung zu /firmen oder /privat */
  audience: 'firmen' | 'privat'
  /** Wert aus eventTypes (lib/content.ts) zum Vorausfüllen der Anfrage */
  eventType: string
  /** Meta-Titel (≤ 50 Zeichen, « · AVA Catering» kommt dazu) */
  metaTitle: string
  /** Meta-Beschreibung (120–165 Zeichen) */
  description: string
  eyebrow: string
  /** Seitentitel, *Wort* = kursiv/orange */
  title: string
  intro: string
  /** Drei Gründe bzw. Ideen, nur für diesen Anlass */
  points: { t: string; d: string }[]
  /** Passende Buffets (Slugs aus den Kategorien) */
  buffets: string[]
  /** Praktischer Tipp zu Menge oder Planung */
  tip: string
  faq: FaqItem[]
  image: string
  imageAlt: string
  /** Zeitraum (Monate 1–12), in dem der Anlass saisonal hervorgehoben wird */
  season?: number[]
  /** Passt für Firmen und Private gleichermassen (Saison-Karte erscheint dann auch auf /firmen) */
  forBoth?: boolean
}

export const occasionList: Occasion[] = [
  {
    slug: 'neujahrsapero',
    name: 'Neujahrsapéro',
    audience: 'firmen',
    eventType: 'Firmenapéro & Empfang',
    metaTitle: 'Neujahrsapéro Catering für Firmen',
    description:
      'Neujahrsapéro für Firma, Team und Kunden: hausgemachtes Fingerfood, Apéro riche und Süsses von AVA Catering aus Pfaffnau. Geliefert in die Region. Offerte gratis.',
    eyebrow: 'Neujahrsapéro · Januar',
    title: 'Ein Neujahrsapéro, über den man im *Büro spricht.*',
    intro:
      'Das neue Jahr beginnt im Team: mit einem Glas, guten Wünschen und Häppchen, die nach mehr schmecken. Dilsah stellt Ihren Neujahrsapéro aus warmem und kaltem Fingerfood zusammen, frisch zubereitet und schön angerichtet.',
    points: [
      { t: 'Für Team und Kunden', d: 'Vom kurzen Anstossen nach der Ansprache bis zum Apéro riche, der das Abendessen ersetzt.' },
      { t: 'Ohne Aufwand für Sie', d: 'Abholung in Pfaffnau, Lieferung oder Lieferung mit Aufbau. Sie kümmern sich um Ihre Gäste.' },
      { t: 'Früh reservieren', d: 'Im Januar feiern viele Firmen in denselben zwei, drei Wochen. Wer früh anfragt, bekommt sein Wunschdatum.' },
    ],
    buffets: ['apero', 'mezze', 'suesses'],
    tip: 'Richtwert: für einen kurzen Apéro bis eine Stunde 5–7 Häppchen pro Person, für einen Apéro riche statt Abendessen 15–20.',
    faq: [
      { q: 'Wann sollte ich den Neujahrsapéro bestellen?', a: 'So früh wie möglich, am besten noch im Dezember. Die Januar-Termine sind begehrt, und wir bereiten jedes Buffet selbst zu.' },
      { q: 'Wie viele Häppchen braucht es pro Person?', a: 'Für einen kurzen Apéro rechnen wir mit 5–7 Häppchen pro Person, für einen Apéro riche mit 15–20. Den genauen Vorschlag erhalten Sie in der Offerte.' },
      { q: 'Kann der Apéro direkt in die Firma geliefert werden?', a: 'Ja. Wir liefern in die Region, auf Wunsch mit Aufbau vor Ort. Ihre Firma erhält eine Rechnung.' },
    ],
    image: '/images/apero-tafel.webp',
    imageAlt: 'Apéro-Tafel mit hausgemachtem Fingerfood für den Neujahrsapéro',
    season: [12, 1],
  },
  {
    slug: 'weihnachtsapero',
    name: 'Weihnachtsapéro',
    audience: 'firmen',
    eventType: 'Firmenapéro & Empfang',
    metaTitle: 'Weihnachtsapéro & Firmen-Weihnachtsessen',
    description:
      'Weihnachtsapéro und Weihnachtsessen für Firmen und Vereine: hausgemachte Häppchen, Buffets und Weihnachtsgebäck von AVA Catering aus Pfaffnau. Offerte gratis.',
    eyebrow: 'Weihnachtsapéro · Dezember',
    title: 'Danke sagen, mit einem *Buffet mit Herz.*',
    intro:
      'Ein Weihnachtsapéro ist das schönste Dankeschön an Team, Kundschaft und Vereinsmitglieder. Hausgemachtes Gebäck, warme Häppchen und Süsses aus der Weihnachtsbäckerei machen den Abend besonders.',
    points: [
      { t: 'Festlich angerichtet', d: 'Herzhafte Häppchen, Gebäck und ein süsser Abschluss, so angerichtet, dass das Buffet selbst zum Blickfang wird.' },
      { t: 'Apéro oder Essen', d: 'Als Apéro im Büro, als Apéro riche oder als Buffet für das Weihnachtsessen mit dem ganzen Team.' },
      { t: 'Planbar', d: 'Datum, Personenzahl und Wünsche angeben, die Offerte folgt persönlich. Ihr Budget pro Person können Sie gleich mitgeben.' },
    ],
    buffets: ['apero', 'mezze', 'suesses'],
    tip: 'Tipp: Für ein Weihnachtsessen als Buffet eignet sich ein Mezze-Buffet mit warmen und kalten Speisen, ergänzt mit Süssem.',
    faq: [
      { q: 'Wie früh muss ich den Weihnachtsapéro bestellen?', a: 'Der Dezember ist die gefragteste Zeit des Jahres. Fragen Sie am besten mehrere Wochen vorher an; kurzfristige Anfragen prüfen wir trotzdem gerne.' },
      { q: 'Gibt es auch Weihnachtsgebäck?', a: 'Ja. Kekse, Kipferl, Kuchen und Dessertgläser ergänzen jedes Buffet oder kommen als eigenes Dessertbuffet.' },
      { q: 'Ist auch ein Weihnachtsessen als Buffet möglich?', a: 'Ja. Für ein Essen empfehlen wir ein Mezze-Buffet oder einen Apéro riche, beide mit warmen und kalten Speisen.' },
    ],
    image: '/images/suess-cupcakes.webp',
    imageAlt: 'Muffins mit Schneeflocken-Dekor für den Weihnachtsapéro',
    season: [11, 12],
  },
  {
    slug: 'geschaeftseroeffnung',
    name: 'Geschäftseröffnung',
    audience: 'firmen',
    eventType: 'Geschäftseröffnung & Kundenevent',
    metaTitle: 'Catering für Geschäftseröffnung & Kundenevent',
    description:
      'Catering zur Geschäftseröffnung, Neueröffnung oder zum Tag der offenen Tür: Fingerfood und Apéro, das Gäste begeistert. Hausgemacht von AVA Catering aus Pfaffnau.',
    eyebrow: 'Eröffnung · Kundenevent',
    title: 'Der erste Eindruck darf *schmecken.*',
    intro:
      'Bei einer Eröffnung erinnern sich Gäste an zwei Dinge: an Ihr Geschäft und an das, was sie gegessen haben. Ein hausgemachter Apéro sorgt dafür, dass beides positiv in Erinnerung bleibt.',
    points: [
      { t: 'Fingerfood im Stehen', d: 'Handliche Häppchen, die man mit einer Hand isst, während man sich umschaut und ins Gespräch kommt.' },
      { t: 'Für jeden Besucherstrom', d: 'Tag der offenen Tür, Vernissage oder Kundenabend: Wir planen die Menge so, dass es bis zum Schluss reicht.' },
      { t: 'Gut für Ihr Bild', d: 'Ein schön angerichtetes Buffet ist das, was Gäste fotografieren und teilen.' },
    ],
    buffets: ['apero', 'suesses', 'themen-party'],
    tip: 'Bei einem Kommen und Gehen über mehrere Stunden planen wir mit der erwarteten Gesamtzahl der Gäste, nicht mit allen gleichzeitig.',
    faq: [
      { q: 'Wie plane ich die Menge, wenn ich die Gästezahl nicht genau kenne?', a: 'Geben Sie eine Schätzung an. Wir planen mit Ihnen die Menge so, dass es reicht, ohne dass viel übrig bleibt.' },
      { q: 'Kann das Buffet im Laden aufgebaut werden?', a: 'Ja. Mit «Lieferung & Aufbau» richten wir das Buffet vor Ort an.' },
      { q: 'Gibt es vegetarische Häppchen?', a: 'Ja, viele unserer Häppchen und Mezze sind von Natur aus vegetarisch. Wünsche geben Sie in der Anfrage an.' },
    ],
    image: '/images/apero-minipizza.webp',
    imageAlt: 'Mini-Pizzen als Fingerfood für eine Geschäftseröffnung',
  },
  {
    slug: 'firmenjubilaeum',
    name: 'Firmenfeier & Jubiläum',
    audience: 'firmen',
    eventType: 'Firmenfeier & Jubiläum',
    metaTitle: 'Catering für Firmenfeier & Firmenjubiläum',
    description:
      'Catering für Firmenfeier, Firmenjubiläum, Sommerfest und Teamevent: Apéro riche, Mezze- und Themenbuffets, hausgemacht von AVA Catering aus Pfaffnau. Offerte gratis.',
    eyebrow: 'Firmenfeier · Jubiläum',
    title: 'Feiern, was Ihr Team *geschafft hat.*',
    intro:
      'Ein Jubiläum, ein erfolgreiches Jahr, ein Sommerfest: Gute Firmenfeiern verbinden. Ein grosszügiges Buffet zum Teilen bringt alle an einen Tisch, von der Werkstatt bis zur Geschäftsleitung.',
    points: [
      { t: 'Buffets zum Teilen', d: 'Mezze, Apéro riche oder ein Themenbuffet: Essen, bei dem man ins Gespräch kommt.' },
      { t: 'Für alle etwas', d: 'Vegetarisch, vegan, halal, glutenfrei oder laktosefrei: Wir planen die Auswahl für Ihr ganzes Team.' },
      { t: 'Ein Ansprechpartner', d: 'Dilsah plant, kocht und stimmt alles persönlich mit Ihnen ab.' },
    ],
    buffets: ['mezze', 'apero', 'themen-party', 'suesses'],
    tip: 'Für eine Feier, die das Abendessen ersetzt, rechnen wir mit einem Apéro riche (15–20 Häppchen pro Person) oder einem Mezze-Buffet.',
    faq: [
      { q: 'Für wie viele Personen kocht AVA Catering?', a: 'Wir sind auf Anlässe mit rund 10 bis 120 Gästen spezialisiert.' },
      { q: 'Können Sie auch ein Sommerfest im Freien beliefern?', a: 'Ja. Geben Sie in der Anfrage den Ort an; Lieferung und Aufbau stimmen wir mit Ihnen ab.' },
      { q: 'Bekommt die Firma eine Rechnung?', a: 'Ja, Firmen erhalten eine Rechnung.' },
    ],
    image: '/images/mezze-buffet.webp',
    imageAlt: 'Mezze-Buffet zum Teilen für eine Firmenfeier',
  },
  {
    slug: 'seminar-workshop',
    name: 'Seminar & Workshop',
    audience: 'firmen',
    eventType: 'Teamlunch & Meeting',
    metaTitle: 'Seminar-Catering, Workshop-Lunch & Pausen',
    description:
      'Catering für Seminar, Workshop, Schulung und Meeting: Lunch-Buffet, einzeln verpackte Lunch-Boxen und Kaffeepausen mit Gebäck. Von AVA Catering aus Pfaffnau.',
    eyebrow: 'Seminar · Workshop · Meeting',
    title: 'Gute Ideen brauchen gutes *Essen.*',
    intro:
      'Nach dem Mittag soll Ihr Team wach sein, nicht müde. Ein leichtes, ausgewogenes Lunch und eine Kaffeepause mit hausgemachtem Gebäck halten die Energie über den ganzen Tag.',
    points: [
      { t: 'Lunch-Box oder Buffet', d: 'Einzeln verpackt und beschriftet für Schulungen, oder als Buffet im Sitzungszimmer.' },
      { t: 'Pünktlich zur Pause', d: 'Wir planen die Lieferung auf Ihren Ablauf, damit das Essen bereit ist, wenn die Pause beginnt.' },
      { t: 'Kaffeepause dazu', d: 'Hausgemachtes Gebäck und Süsses für den Morgen oder den Nachmittag.' },
    ],
    buffets: ['lunch', 'suesses', 'apero'],
    tip: 'Richtwert Kaffeepause: 2–3 Stück Gebäck pro Person. Lunch: eine Portion bzw. eine Lunch-Box pro Person.',
    faq: [
      { q: 'Gibt es einzeln verpackte Lunch-Boxen?', a: 'Ja. Auf Wunsch einzeln verpackt und beschriftet, ideal für Schulungen und Workshops.' },
      { q: 'Kann ich Lunch und Kaffeepause zusammen bestellen?', a: 'Ja. Geben Sie in der Anfrage beides an, Sie erhalten eine gemeinsame Offerte.' },
      { q: 'Wie berücksichtigen Sie Allergien?', a: 'Geben Sie Allergien und Ernährungswünsche in der Anfrage an. Wir stimmen die Auswahl persönlich mit Ihnen ab.' },
    ],
    image: '/images/lunch-box.webp',
    imageAlt: 'Lunch-Boxen für ein Seminar oder einen Workshop',
  },
  {
    slug: 'geburtstag',
    name: 'Geburtstag',
    audience: 'privat',
    eventType: 'Geburtstag',
    metaTitle: 'Partyservice & Catering für Geburtstage',
    description:
      'Partyservice für Geburtstage: Apéro, Mezze-, Burger-, Pizza- und Pasta-Buffets für runde Geburtstage und Kinderpartys. Hausgemacht von AVA Catering aus Pfaffnau.',
    eyebrow: 'Geburtstag · Partyservice',
    title: 'Sie feiern. Wir *kochen.*',
    intro:
      'Ob 18, 40 oder 80: Am eigenen Geburtstag sollten Sie bei Ihren Gästen sein, nicht in der Küche. Wir bereiten Ihr Buffet frisch zu, Sie holen es ab oder lassen es liefern.',
    points: [
      { t: 'Mit oder ohne Motto', d: 'Chicken Burger, Pizza, Pasta oder mediterran: Ein Thema macht die Party einfacher.' },
      { t: 'Für Gross und Klein', d: 'Vom Kindergeburtstag bis zum runden Geburtstag mit der ganzen Familie.' },
      { t: 'Süsses dazu', d: 'Kuchen, Muffins und Dessertgläser für den süssen Abschluss.' },
    ],
    buffets: ['themen-party', 'apero', 'mezze', 'suesses'],
    tip: 'Tipp: Bei Kindergeburtstagen kommt das Pizza- oder Burger-Buffet am besten an. Die Zahl der Kinder geben Sie in der Nachricht an.',
    faq: [
      { q: 'Kann ich das Buffet selbst abholen?', a: 'Ja. Sie können Ihr Buffet in Pfaffnau abholen oder liefern lassen.' },
      { q: 'Gibt es ein Buffet für einen Kindergeburtstag?', a: 'Ja. Pizza- und Burger-Buffets sind bei Kindern besonders beliebt.' },
      { q: 'Ab wie vielen Gästen lohnt sich ein Catering?', a: 'Wir kochen für Anlässe ab rund 10 Gästen.' },
    ],
    image: '/images/themen-burger.webp',
    imageAlt: 'Chicken-Burger-Buffet für eine Geburtstagsparty',
  },
  {
    slug: 'familienfest',
    name: 'Taufe, Kommunion & Familienfest',
    audience: 'privat',
    eventType: 'Familienfest',
    metaTitle: 'Catering für Taufe, Kommunion & Familienfest',
    description:
      'Catering für Taufe, Erstkommunion, Konfirmation und Familienfeste: hausgemachte Buffets und Süsses für 10 bis 120 Gäste. Von AVA Catering aus Pfaffnau.',
    eyebrow: 'Taufe · Kommunion · Familienfest',
    title: 'Die ganze Familie an *einem Tisch.*',
    intro:
      'Taufe, Erstkommunion, Konfirmation oder einfach ein Familienfest: Wenn alle zusammenkommen, soll das Essen so liebevoll sein wie der Anlass. Wir kochen so, wie man es für die eigene Familie tut.',
    points: [
      { t: 'Für alle Generationen', d: 'Vom Gebäck für die Kinder bis zu Mezze und warmen Speisen für die Grosseltern.' },
      { t: 'Zuhause oder im Saal', d: 'Abholung, Lieferung oder Lieferung mit Aufbau, ganz wie es für Ihr Fest passt.' },
      { t: 'Mit süssem Abschluss', d: 'Torte, Kuchen und Dessertbuffet runden das Fest ab.' },
    ],
    buffets: ['mezze', 'apero', 'themen-party', 'suesses'],
    tip: 'Tipp: Ein Familienbuffet mit warmen und kalten Speisen und ein Dessertbuffet decken Mittag- oder Abendessen ab.',
    faq: [
      { q: 'Kann das Essen in den Gemeindesaal geliefert werden?', a: 'Ja. Geben Sie den Ort in der Anfrage an, wir stimmen Lieferung und Aufbau mit Ihnen ab.' },
      { q: 'Gibt es Halal- oder vegetarische Optionen?', a: 'Ja. Vegetarisch, vegan, halal, glutenfrei und laktosefrei können Sie in der Anfrage auswählen.' },
      { q: 'Wie früh sollte ich anfragen?', a: 'Am besten mindestens 7 Tage vorher, an Frühlingswochenenden mit vielen Kommunionen und Konfirmationen früher.' },
    ],
    image: '/images/suess-torte.webp',
    imageAlt: 'Torte mit Erdbeeren für ein Familienfest',
  },
  {
    slug: 'vereinsanlass',
    name: 'Vereinsanlass',
    audience: 'privat',
    eventType: 'Vereinsanlass',
    metaTitle: 'Catering für Vereinsanlass & Generalversammlung',
    description:
      'Catering für Generalversammlung, Vereinsfest, Jubiläum und Helferessen: Apéro, Buffets und Gebäck für Vereine. Hausgemacht von AVA Catering aus Pfaffnau.',
    eyebrow: 'Verein · GV · Helferessen',
    title: 'Für alle, die *mithelfen.*',
    intro:
      'Nach der Generalversammlung, beim Helferessen oder am Vereinsjubiläum: Ein gutes Buffet ist das schönste Dankeschön an alle, die das Jahr über anpacken.',
    points: [
      { t: 'Apéro nach der GV', d: 'Häppchen und Gebäck, mit denen der offizielle Teil gemütlich ausklingt.' },
      { t: 'Helferessen', d: 'Ein unkompliziertes Buffet, das satt macht: Pasta, Burger oder mediterran.' },
      { t: 'Budget im Blick', d: 'Geben Sie Ihr Budget pro Person an, wir stellen ein passendes Angebot zusammen.' },
    ],
    buffets: ['apero', 'themen-party', 'mezze'],
    tip: 'Tipp: Für eine GV mit anschliessendem Apéro reicht meist ein Apéro mit 8–12 Häppchen pro Person.',
    faq: [
      { q: 'Können wir das Buffet selbst abholen?', a: 'Ja. Sie können das Buffet in Pfaffnau abholen oder liefern lassen, auf Wunsch mit Aufbau.' },
      { q: 'Können Sie in eine Turnhalle oder einen Saal liefern?', a: 'Ja. Lieferung mit Aufbau ist möglich, Details stimmen wir mit Ihnen ab.' },
      { q: 'Wie viele Gäste sind möglich?', a: 'Wir sind auf Anlässe mit rund 10 bis 120 Gästen spezialisiert.' },
    ],
    image: '/images/gebaeck-boerek.webp',
    imageAlt: 'Börek-Rollen aus dem Ofen für einen Vereinsapéro',
  },
  {
    slug: 'sommerfest',
    name: 'Sommerfest & Gartenfest',
    audience: 'privat',
    forBoth: true,
    eventType: 'Familienfest',
    metaTitle: 'Catering für Sommerfest & Gartenfest',
    description:
      'Catering fürs Sommerfest im Garten, Quartier, Verein oder Team: Burger, Pizza, Grillgemüse, Fingerfood und Süsses. Hausgemacht von AVA Catering aus Pfaffnau.',
    eyebrow: 'Sommerfest · Gartenfest',
    title: 'Der Sommer schmeckt am besten *draussen.*',
    intro:
      'Lange Abende, ein Tisch im Garten und alle, die man gern hat: Für Ihr Sommerfest bereiten wir Buffets zu, die bei warmem Wetter Freude machen. Ob Gartenfest mit der Familie, Quartierfest, Vereinsplausch oder Sommerabend mit dem Team.',
    points: [
      { t: 'Leicht und sommerlich', d: 'Grillgemüse, frische Salate, Fingerfood und Gebäck, die auch draussen gut schmecken.' },
      { t: 'Burger- oder Pizza-Abend', d: 'Ein Themenbuffet, bei dem sich alle selbst bedienen: unkompliziert und gesellig.' },
      { t: 'Sommerwochenenden sind beliebt', d: 'Zwischen Juni und August sind die Samstage schnell vergeben. Sichern Sie sich Ihr Wunschdatum früh.' },
    ],
    buffets: ['themen-party', 'mezze', 'apero', 'suesses'],
    tip: 'Tipp: Für ein Sommerfest am Abend ersetzt ein Themenbuffet mit Beilagen das Abendessen. Ein Dessertbuffet rundet ab.',
    faq: [
      { q: 'Können Sie in den Garten oder ins Quartier liefern?', a: 'Ja. Geben Sie den Ort in der Anfrage an. Wir liefern in die Region, auf Wunsch mit Aufbau. Abholung in Pfaffnau ist ebenfalls möglich.' },
      { q: 'Eignet sich das auch für ein Sommerfest mit dem Team?', a: 'Ja. Viele Firmen feiern im Sommer draussen. Ihre Firma erhält eine Rechnung, Ablauf und Menge stimmen wir mit Ihnen ab.' },
      { q: 'Wie früh sollte ich anfragen?', a: 'Am besten mindestens 7 Tage vorher, für Samstage im Juni, Juli und August lieber einige Wochen früher.' },
    ],
    image: '/images/themen-burger-2.webp',
    imageAlt: 'Hausgemachte Burger für ein Sommerfest im Garten',
    season: [6, 7, 8],
  },
]

export const occasionBySlug = (slug: string) => occasionList.find((o) => o.slug === slug)

export const occasionOgImage = (o: Occasion) => `/og/anlass-${o.slug}.jpg`

export const occasionInquiryHref = (o: Occasion) => `/anfrage?anlass=${encodeURIComponent(o.eventType)}&von=${o.slug}`
