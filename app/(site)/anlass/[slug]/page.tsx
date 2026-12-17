import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check, Phone, Whatsapp } from '@/components/Icons'
import { CtaBand, Faq, ImageHero, JsonLd, SectionHead, TrustBar, breadcrumbJsonLd, faqJsonLd } from '@/components/site/sections'
import { getCategories, getSettings } from '@/lib/data'
import { occasionBySlug, occasionInquiryHref, occasionList, occasionOgImage } from '@/lib/occasions'
import { regions } from '@/lib/regions'
import { businessId, pageMeta } from '@/lib/seo'
import { siteUrl, telHref } from '@/lib/utils'

export const revalidate = 300
export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return occasionList.map((o) => ({ slug: o.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const o = occasionBySlug(slug)
  if (!o) return {}
  return pageMeta({
    title: o.metaTitle,
    description: o.description,
    path: `/anlass/${o.slug}`,
    image: occasionOgImage(o),
    imageAlt: `AVA Catering – ${o.name}`,
  })
}

export default async function OccasionPage({ params }: Props) {
  const { slug } = await params
  const o = occasionBySlug(slug)
  if (!o) notFound()
  const [s, allCats] = await Promise.all([getSettings(), getCategories()])
  const base = siteUrl()
  const cats = o.buffets.map((b) => allCats.find((c) => c.slug === b)).filter((c): c is (typeof allCats)[number] => !!c)
  const others = occasionList.filter((x) => x.slug !== o.slug)
  const href = occasionInquiryHref(o)
  const wa = s.whatsapp && `https://wa.me/${s.whatsapp}?text=${encodeURIComponent(`Grüezi Dilsah, ich plane einen Anlass (${o.name}) und hätte gerne eine Offerte.`)}`

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Anlässe', path: '/anlass' }, { name: o.name, path: `/anlass/${o.slug}` }], base)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${base}/anlass/${o.slug}#service`,
          serviceType: `Catering ${o.name}`,
          name: `${o.name}: Catering von AVA Catering`,
          description: o.intro,
          url: `${base}/anlass/${o.slug}`,
          image: `${base}${occasionOgImage(o)}`,
          provider: { '@id': businessId() },
          audience: { '@type': o.audience === 'firmen' ? 'BusinessAudience' : 'PeopleAudience', name: o.audience === 'firmen' ? 'Firmen & Geschäfte' : 'Private & Vereine' },
          areaServed: regions.map((r) => ({ '@type': 'City', name: r.name })),
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `Buffets für ${o.name}`,
            itemListElement: cats.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: c.title, url: `${base}/angebot/${c.slug}` } })),
          },
        }}
      />
      <JsonLd data={faqJsonLd(o.faq)} />

      <ImageHero
        crumbs={[
          { href: '/anlass', label: 'Anlässe' },
          { href: `/anlass/${o.slug}`, label: o.name },
        ]}
        eyebrow={o.eyebrow}
        title={o.title}
        text={o.intro}
        image={o.image}
        imageAlt={o.imageAlt}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={href} className="btn btn-primary">
            Offerte für {o.name} anfragen <ArrowRight className="size-4" />
          </Link>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <Whatsapp className="size-4" /> Per WhatsApp fragen
            </a>
          ) : (
            <a href={telHref(s.phone)} className="btn btn-secondary">
              <Phone className="size-4" /> {s.phone.replace('+41 ', '0')}
            </a>
          )}
        </div>
        <p className="text-muted mt-6 text-[0.95rem]">Unverbindlich & kostenlos · persönliche Offerte in der Regel innert zwei Arbeitstagen</p>
      </ImageHero>

      <div className="container-x -mt-4 pb-16 lg:pb-20">
        <TrustBar />
      </div>

      {/* ───────────── Warum ───────────── */}
      <section className="pb-20 lg:pb-28">
        <div className="container-x">
          <SectionHead eyebrow={o.name} title="Darauf können Sie *zählen*." />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {o.points.map((p, i) => (
              <li key={p.t} data-reveal style={{ '--d': `${i * 90}ms` } as React.CSSProperties} className="rounded-[1.5rem] bg-white/80 p-7 shadow-[0_24px_50px_-40px_rgba(47,57,22,0.6)]">
                <span className="bg-orange-soft text-orange grid size-10 place-items-center rounded-full">
                  <Check className="size-4" />
                </span>
                <h2 className="text-olive-deep mt-5 font-serif text-[1.7rem] leading-tight">{p.t}</h2>
                <p className="text-muted mt-2 leading-relaxed">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Passende Buffets ───────────── */}
      <section className="bg-sand/60 py-20 lg:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Passende Buffets" title={`Was zum ${o.name} *passt*.`} text={o.tip} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cats.map((c, i) => (
              <Link
                key={c.slug}
                href={`/angebot/${c.slug}`}
                data-reveal
                style={{ '--d': `${(i % 4) * 70}ms` } as React.CSSProperties}
                className="group bg-olive relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-[1.5rem] p-5"
              >
                {c.image && <Image src={c.image} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-(--ease-soft) group-hover:scale-105" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="relative">
                  <p className="text-orange-soft text-[0.7rem] tracking-[0.22em] uppercase">{c.subtitle}</p>
                  <h3 className="text-cream mt-1 font-serif text-[1.7rem] leading-tight">{c.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link href={href} className="btn btn-primary">
              Jetzt unverbindlich anfragen <ArrowRight className="size-4" />
            </Link>
            <Link href={o.audience === 'firmen' ? '/firmen' : '/privat'} className="btn btn-secondary">
              {o.audience === 'firmen' ? 'Alles für Firmen' : 'Alles für Feste'}
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Fragen ───────────── */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHead eyebrow="Gut zu wissen" title={`${o.name}: *Fragen*.`} />
            <div data-reveal className="mt-10">
              <p className="text-muted text-sm">Weitere Anlässe:</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {others.map((x) => (
                  <li key={x.slug}>
                    <Link href={`/anlass/${x.slug}`} className="border-line text-olive hover:border-orange hover:text-orange inline-flex min-h-11 items-center rounded-full border bg-white/70 px-4 py-2 text-sm transition">
                      {x.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Faq items={o.faq} />
        </div>
      </section>

      <CtaBand s={s} title={`Ihr *${o.name}?*`} />
    </>
  )
}
