import Link from 'next/link'
import { and, asc, desc, eq, gte, inArray, ne, sql } from 'drizzle-orm'
import { createOffer } from '@/app/admin/offer-actions'
import { SubmitButton } from '@/components/admin/forms'
import { DbMissing, PageTitle, Panel, StatusBadge } from '@/components/admin/ui'
import { inquiries, offers } from '@/db/schema'
import { getDb } from '@/lib/db'
import { formatDate, formatDateTime } from '@/lib/utils'

export default async function Dashboard() {
  const db = getDb()
  if (!db) return (<><PageTitle title="Übersicht" /><DbMissing /></>)

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich' }).format(new Date())
  const [counts, latest, upcoming, [openOffers], origins] = await Promise.all([
    db
      .select({
        neu: sql<number>`count(*) filter (where ${inquiries.status} = 'neu')::int`,
        offen: sql<number>`count(*) filter (where ${inquiries.status} in ('in_bearbeitung','offeriert'))::int`,
        bestaetigt: sql<number>`count(*) filter (where ${inquiries.status} = 'bestaetigt' and ${inquiries.eventDate} >= ${today})::int`,
      })
      .from(inquiries),
    db.select().from(inquiries).where(ne(inquiries.status, 'spam')).orderBy(desc(inquiries.createdAt)).limit(6),
    db
      .select()
      .from(inquiries)
      .where(and(gte(inquiries.eventDate, today), inArray(inquiries.status, ['bestaetigt', 'offeriert', 'in_bearbeitung', 'neu'])))
      .orderBy(asc(inquiries.eventDate))
      .limit(6),
    db
      .select({ n: sql<number>`count(*)::int` })
      .from(offers)
      .where(eq(offers.status, 'gesendet'))
      .catch(() => [{ n: 0 }]),
    // Herkunft der Anfragen der letzten 90 Tage (automatisch erkannt bzw. Angabe im Formular)
    db
      .select({ source: inquiries.source, heardFrom: inquiries.heardFrom })
      .from(inquiries)
      .where(and(ne(inquiries.status, 'spam'), gte(inquiries.createdAt, sql`now() - interval '90 days'`)))
      .catch(() => []),
  ])
  const originCount = new Map<string, number>()
  for (const o of origins) {
    const auto = o.source?.split(' · ')[0].replace(/ \(.*\)$/, '')
    const label = auto && !auto.startsWith('Direkt') ? auto : (o.heardFrom ?? auto ?? 'Unbekannt')
    originCount.set(label, (originCount.get(label) ?? 0) + 1)
  }
  const originList = [...originCount].sort((a, b) => b[1] - a[1])
  const c = counts[0]
  // 'de-CH' liefert «07 Uhr» (→ NaN), darum reine Stundenzahl im 24-h-Format
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Zurich' }).format(new Date()))
  const greet = hour < 11 ? 'Guten Morgen' : hour < 18 ? 'Hallo' : 'Guten Abend'

  return (
    <>
      <PageTitle title={`${greet}, Dilsah`} text="Hier sehen Sie auf einen Blick, was ansteht.">
        <form action={createOffer}>
          <SubmitButton pendingText="Wird erstellt …" className="w-full sm:w-auto">+ Neue Offerte</SubmitButton>
        </form>
      </PageTitle>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {[
          { label: 'Neue Anfragen', value: c.neu, href: '/admin/anfragen?status=neu', accent: true },
          { label: 'In Bearbeitung', value: c.offen, href: '/admin/anfragen?status=offen' },
          { label: 'Bestätigte Events', value: c.bestaetigt, href: '/admin/kalender' },
          { label: 'Offerten ohne Antwort', value: openOffers.n, href: '/admin/offerten?status=gesendet' },
        ].map((k) => (
          <Link key={k.label} href={k.href} className={`rounded-[1.6rem] border p-5 transition hover:-translate-y-0.5 sm:p-6 ${k.accent ? 'bg-orange border-orange text-white' : 'border-line bg-white'}`}>
            <p className={`text-[0.95rem] leading-snug font-semibold ${k.accent ? 'text-white' : 'text-muted'}`}>{k.label}</p>
            <p className={`mt-2 font-serif text-[2rem] sm:text-[2.3rem] ${k.accent ? '' : 'text-olive-deep'}`}>{k.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Panel title="Neueste Anfragen" actions={<Link href="/admin/anfragen" className="text-orange inline-flex min-h-11 items-center text-sm">Alle →</Link>}>
          {latest.length === 0 ? (
            <p className="text-muted">Noch keine Anfragen – sobald jemand das Formular ausfüllt, erscheint sie hier.</p>
          ) : (
            <ul className="divide-line -my-3 divide-y">
              {latest.map((i) => (
                <li key={i.id}>
                  <Link href={`/admin/anfragen/${i.id}`} className="hover:bg-sand/50 -mx-3 flex items-center justify-between gap-4 rounded-xl px-3 py-3">
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{i.name}</span>
                      <span className="text-muted block truncate text-sm">
                        {i.kind === 'kontakt' ? 'Kontaktnachricht' : `${i.eventType ?? 'Anfrage'}${i.guests ? ` · ${i.guests} P.` : ''}`} · {formatDateTime(i.createdAt)}
                      </span>
                    </span>
                    <StatusBadge status={i.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Nächste Anlässe" actions={<Link href="/admin/kalender" className="text-orange inline-flex min-h-11 items-center text-sm">Kalender →</Link>}>
          {upcoming.length === 0 ? (
            <p className="text-muted">Keine anstehenden Anlässe.</p>
          ) : (
            <ul className="divide-line -my-3 divide-y">
              {upcoming.map((i) => (
                <li key={i.id}>
                  <Link href={`/admin/anfragen/${i.id}`} className="hover:bg-sand/50 -mx-3 flex items-center gap-4 rounded-xl px-3 py-3">
                    <span className="bg-sand text-olive-deep grid w-14 shrink-0 place-items-center rounded-xl py-1.5 text-center leading-tight">
                      <span className="font-serif text-2xl">{formatDate(i.eventDate, { day: '2-digit' })}</span>
                      <span className="text-[0.8rem] font-semibold">{formatDate(i.eventDate, { month: 'short' })}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{i.company || i.name}</span>
                      <span className="text-muted block truncate text-sm">
                        {i.eventType} · {i.guests ?? '?'} Personen{i.eventTime ? ` · ${i.eventTime}` : ''}
                      </span>
                    </span>
                    <StatusBadge status={i.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="mt-6">
        <Panel title="Woher kommen die Anfragen? (letzte 90 Tage)">
          {originList.length === 0 ? (
            <p className="text-muted">Noch keine Angaben. Ab jetzt zeigt jede neue Anfrage, ob sie über Google, Instagram, ChatGPT, einen Flyer oder eine Empfehlung kam.</p>
          ) : (
            <ul className="flex flex-wrap gap-2">
              {originList.map(([label, n]) => (
                <li key={label} className="bg-sand text-olive-deep rounded-full px-4 py-2 text-[0.95rem]">
                  {label} <span className="font-semibold">{n}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  )
}
