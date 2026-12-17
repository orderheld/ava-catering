import Link from 'next/link'
import { ArrowRight } from '@/components/Icons'
import { occasionList, type Occasion } from '@/lib/occasions'
import { SectionHead } from './sections'

/** Interne Links auf die Anlass-Seiten (für Besucher und Google). */
export function OccasionLinks({ audience, title }: { audience: Occasion['audience']; title: string }) {
  const list = occasionList.filter((o) => o.audience === audience)
  return (
    <section className="pb-20 lg:pb-28">
      <div className="container-x">
        <SectionHead eyebrow="Nach Anlass" title={title} />
        <ul data-reveal className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((o) => (
            <li key={o.slug}>
              <Link href={`/anlass/${o.slug}`} className="border-line group flex min-h-16 items-center justify-between gap-3 rounded-[1.25rem] border bg-white/70 px-5 py-4 transition hover:border-orange">
                <span className="text-olive-deep font-serif text-xl leading-tight">{o.name}</span>
                <ArrowRight className="text-orange size-4 shrink-0 transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
