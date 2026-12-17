import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@/components/Icons'
import { occasionBySlug, occasionInquiryHref } from '@/lib/occasions'
import { seasonalNote } from '@/lib/season'

/**
 * Saison-Karte (Weihnachts- bzw. Neujahrsapéro) für Start- und Firmenseite.
 * Erscheint nur in der Saison (lib/season.ts), sonst wird nichts angezeigt.
 */
export function SeasonalFeature() {
  const note = seasonalNote()
  if (!note) return null
  const o = occasionBySlug(note.href.split('/').pop()!)
  if (!o) return null
  return (
    <section aria-label={note.short} className="container-x pb-20 lg:pb-24">
      <div data-reveal className="bg-olive-deep grain relative grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.15fr_1fr]">
        {/* feine Goldlinien als Rahmen */}
        <span aria-hidden className="border-gold/40 pointer-events-none absolute inset-3 z-10 rounded-[1.6rem] border" />
        <div className="relative px-8 py-12 sm:px-12 lg:py-16">
          <p className="text-gold flex items-center gap-3 text-xs tracking-[0.32em] uppercase">
            <span aria-hidden>✦</span> {note.short}
          </p>
          <h2 className="text-cream mt-6 font-serif text-[clamp(2.3rem,4.6vw,3.6rem)] leading-[1.05]">
            {o.slug === 'neujahrsapero' ? (
              <>
                Das neue Jahr beginnt <em className="text-gold-soft">mit Ihrem Team.</em>
              </>
            ) : (
              <>
                Danke sagen, mit einem <em className="text-gold-soft">Buffet mit Herz.</em>
              </>
            )}
          </h2>
          <p className="text-olive-soft/85 mt-6 max-w-lg text-lg leading-relaxed">{o.points[o.points.length - 1].d}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={occasionInquiryHref(o)} className="btn bg-gold-soft text-olive-deep hover:bg-white">
              Wunschdatum anfragen <ArrowRight className="size-4" />
            </Link>
            <Link href={note.href} className="btn text-gold-soft border-gold/50 border hover:border-gold-soft">
              Mehr zum {o.name}
            </Link>
          </div>
        </div>
        <div className="relative min-h-[280px]">
          <Image src={o.image} alt={o.imageAlt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          <div className="from-olive-deep absolute inset-0 bg-gradient-to-b to-transparent lg:bg-gradient-to-r" />
        </div>
      </div>
    </section>
  )
}
