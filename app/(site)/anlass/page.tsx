import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@/components/Icons'
import { CtaBand, JsonLd, PageHero, SectionHead, breadcrumbJsonLd } from '@/components/site/sections'
import { getSettings } from '@/lib/data'
import { occasionList, type Occasion } from '@/lib/occasions'
import { pageMeta } from '@/lib/seo'
import { siteUrl } from '@/lib/utils'

export const revalidate = 300

export const metadata = pageMeta({
  title: 'Catering nach Anlass: Apéro, Feier, Lunch',
  description:
    'Catering für jeden Anlass: Neujahrs- und Weihnachtsapéro, Geschäftseröffnung, Firmenfeier, Seminar, Geburtstag, Taufe, GV und Sommerfest. Hausgemacht aus Pfaffnau.',
  path: '/anlass',
  image: '/og-angebot.jpg',
})

/** `top`: erste Reihe oben auf der Seite – ohne Einblend-Animation und mit schnell geladenem ersten Bild (LCP auf dem Handy). */
function Cards({ list, top = false }: { list: Occasion[]; top?: boolean }) {
  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((o, i) => (
        <li key={o.slug} data-reveal={top ? undefined : ''} style={{ '--d': `${(i % 4) * 70}ms` } as React.CSSProperties}>
          <Link href={`/anlass/${o.slug}`} className="group bg-olive relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[1.5rem] p-6">
            <Image src={o.image} alt="" fill {...(top && i === 0 ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {})} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-(--ease-soft) group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="relative">
              <h3 className="text-cream font-serif text-[1.8rem] leading-tight">{o.name}</h3>
              <span className="text-orange-soft mt-2 inline-flex items-center gap-2 text-sm">
                Ansehen <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default async function OccasionHub() {
  const s = await getSettings()
  const base = siteUrl()
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Anlässe', path: '/anlass' }], base)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Catering nach Anlass',
          itemListElement: occasionList.map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: o.name, url: `${base}/anlass/${o.slug}` })),
        }}
      />
      <PageHero eyebrow="Anlässe" title="Für jeden Anlass das *passende Buffet*." text="Wählen Sie Ihren Anlass: Sie sehen, welche Buffets passen, mit welcher Menge Sie rechnen können und was andere oft fragen." />
      <section className="pb-20 lg:pb-28">
        <div className="container-x space-y-16">
          <div>
            <SectionHead eyebrow="Firmen & Geschäfte" title="Fürs *Geschäft*." />
            <Cards list={occasionList.filter((o) => o.audience === 'firmen')} top />
          </div>
          <div>
            <SectionHead eyebrow="Private & Vereine" title="Fürs *Fest*." />
            <Cards list={occasionList.filter((o) => o.audience === 'privat')} />
          </div>
        </div>
      </section>
      <CtaBand s={s} />
    </>
  )
}
