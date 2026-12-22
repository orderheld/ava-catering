import { InquiryWizard } from '@/components/site/InquiryWizard'
import { JsonLd, PageHero, breadcrumbJsonLd } from '@/components/site/sections'
import { pageMeta } from '@/lib/seo'
import { getBlockedDates, getCategories, getSettings, getThemes } from '@/lib/data'
import { siteUrl } from '@/lib/utils'

export const metadata = pageMeta({
  title: 'Catering anfragen',
  description:
    'Catering unverbindlich anfragen: Anlass, Datum und Personenzahl angeben und ein persönliches Angebot von AVA Catering aus Pfaffnau erhalten.',
  path: '/anfrage',
})

const nextSteps = [
  { t: 'Anfrage senden', d: 'Anlass, Datum und Personenzahl genügen. Dauert rund zwei Minuten.' },
  { t: 'Persönliches Angebot', d: 'Dilsah meldet sich in der Regel innerhalb von zwei Arbeitstagen.' },
  { t: 'Bestätigen & geniessen', d: 'Erst mit Ihrer Bestätigung wird es verbindlich.' },
]

export default async function AnfragePage({ searchParams }: { searchParams: Promise<{ angebot?: string; thema?: string; anlass?: string; personen?: string; ort?: string }> }) {
  const [{ angebot, thema, anlass, personen, ort }, s, cats, themes, blocked] = await Promise.all([searchParams, getSettings(), getCategories(), getThemes(), getBlockedDates()])
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Anfrage', path: '/anfrage' }], siteUrl())} />
      <PageHero eyebrow="Anfrage" title="In vier Schritten zu *Ihrem Buffet*." text="Unverbindlich und kostenlos. Sie erhalten ein persönliches Angebot, in der Regel innerhalb von zwei Arbeitstagen." />
      <section aria-label="So geht es weiter" className="container-x -mt-6 pb-12 lg:-mt-10 lg:pb-16">
        <ol className="border-line grid grid-cols-3 gap-3 rounded-[1.5rem] border bg-white p-4 sm:gap-6 sm:p-6">
          {nextSteps.map((st, i) => (
            <li key={st.t} className="flex flex-col items-start gap-2 sm:flex-row sm:gap-3">
              <span className="border-orange/40 text-orange grid size-9 shrink-0 place-items-center rounded-full border font-serif text-lg italic">{i + 1}</span>
              <span>
                <span className="text-olive-deep block text-sm leading-snug font-medium sm:text-base">{st.t}</span>
                <span className="text-muted hidden text-sm leading-relaxed sm:block">{st.d}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
      <section className="container-x pb-24 lg:pb-32">
        <InquiryWizard
          categories={cats.map(({ slug, title, subtitle, image }) => ({ slug, title, subtitle, image }))}
          themes={themes.map((t) => t.title)}
          blocked={blocked}
          initialOffering={angebot}
          initialTheme={thema}
          initialEventType={anlass}
          initialGuests={Number(personen) || undefined}
          initialLocation={ort?.slice(0, 80)}
          phone={s.phone}
          leadTime={s.leadTime}
        />
      </section>
    </>
  )
}
