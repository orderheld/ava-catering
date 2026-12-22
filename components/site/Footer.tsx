import Link from 'next/link'
import { googleProfile, instagramUrl, phoneHours, type SiteSettings } from '@/lib/content'
import { Clock, Instagram, Mail, Phone, Pin, Star, Whatsapp } from '@/components/Icons'
import { occasionList } from '@/lib/occasions'
import { regions } from '@/lib/regions'
import { telHref } from '@/lib/utils'

export function Footer({ s }: { s: SiteSettings }) {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-olive-deep text-olive-soft relative overflow-hidden">
      <svg className="text-orange/70 pointer-events-none absolute -top-10 right-0 h-[130%] w-[60%] opacity-40" viewBox="0 0 600 600" fill="none" aria-hidden>
        <path d="M600 40C420 60 300 160 320 300s-120 260-320 280" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <div className="container-x relative grid gap-14 py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-24">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/ava-logo-hell.svg" alt="AVA Catering" width={155} height={96} loading="lazy" decoding="async" className="h-24 w-auto" />
          <p className="text-olive-soft/75 mt-6 max-w-xs text-[0.95rem] leading-relaxed">
            Hausgemachtes Catering von Dilsah Sever aus Pfaffnau: für Firmen, Geschäfte und Feste.
          </p>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-medium tracking-[0.25em] text-[#f08a3e] uppercase">Angebot</h2>
          <ul className="md:space-y-3 text-[0.95rem]">
            {[
              ['Apéro-Buffet', '/angebot/apero'],
              ['Mezze-Buffet', '/angebot/mezze'],
              ['Lunch-Buffet', '/angebot/lunch'],
              ['Themen-Party-Service', '/angebot/themen-party'],
              ['Süsses & Gebäck', '/angebot/suesses'],
            ].map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="inline-flex min-h-11 items-center hover:text-white md:min-h-0"><span className="link-underline">{l}</span></Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-medium tracking-[0.25em] text-[#f08a3e] uppercase">Kontakt</h2>
          <ul className="space-y-1 text-[0.95rem]">
            <li className="flex gap-3 pb-2">
              <Pin className="mt-0.5 size-4 shrink-0" />
              <a href={googleProfile.profile} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {s.street}
                <br />
                {s.zip} {s.city}
              </a>
            </li>
            <li>
              <a href={telHref(s.phone)} className="flex min-h-11 items-center gap-3 hover:text-white">
                <Phone className="size-4" /> {s.phone.replace('+41 ', '0')}
              </a>
            </li>
            <li>
              <a href={`mailto:${s.email}`} className="flex min-h-11 items-center gap-3 hover:text-white">
                <Mail className="size-4" /> {s.email}
              </a>
            </li>
            {s.whatsapp && (
              <li>
                <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-white">
                  <Whatsapp className="size-4" /> WhatsApp
                </a>
              </li>
            )}
            <li>
              <a href={instagramUrl(s)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-white">
                <Instagram className="size-4" /> Instagram
              </a>
            </li>
            <li>
              <a href={googleProfile.review} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-white">
                <Star className="size-4" /> Auf Google bewerten
              </a>
            </li>
          </ul>
          {phoneHours.length > 0 && (
            <div className="mt-6 flex gap-3 text-[0.9rem]">
              <Clock className="mt-0.5 size-4 shrink-0" />
              <div>
                <p className="text-olive-soft/60 text-xs tracking-[0.2em] uppercase">Telefonisch erreichbar</p>
                {phoneHours.map((h) => (
                  <p key={h.label} className="mt-1">{h.label}: {h.opens}–{h.closes}</p>
                ))}
              </div>
            </div>
          )}
        </div>
        <div>
          <h2 className="mb-5 text-xs font-medium tracking-[0.25em] text-[#f08a3e] uppercase">Seiten</h2>
          <ul className="md:space-y-3 text-[0.95rem]">
            {[
              ['Firmen & Geschäfte', '/firmen'],
              ['Feste & Feiern', '/privat'],
              ['Über uns', '/ueber-uns'],
              ['Galerie', '/galerie'],
              ['Häufige Fragen', '/faq'],
              ['Kontakt', '/kontakt'],
            ].map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="inline-flex min-h-11 items-center hover:text-white md:min-h-0"><span className="link-underline">{l}</span></Link>
              </li>
            ))}
          </ul>
          <Link href="/anfrage" className="btn btn-primary mt-8 !px-5 !py-3 text-sm">Anfrage starten</Link>
        </div>
      </div>
      {/* Liefergebiet: interne Links auf die Ortsseiten (lokale Suche) */}
      <div className="border-olive-soft/10 relative border-t">
        <nav aria-label="Catering in der Region" className="container-x py-6 text-[0.85rem]">
          <h2 className="mb-3 text-xs font-medium tracking-[0.25em] text-[#f08a3e] uppercase">Catering in der Region</h2>
          <ul className="flex flex-wrap gap-x-5">
            {regions.map((r) => (
              <li key={r.slug}>
                <Link href={`/catering/${r.slug}`} className="text-olive-soft/80 inline-flex min-h-11 items-center hover:text-white">
                  Catering {r.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/catering" className="text-olive-soft/80 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">Liefergebiet</Link>
            </li>
          </ul>
        </nav>
      </div>
      {/* Anlässe: interne Links auf die Anlass-Seiten (Suche nach dem Anlass) */}
      <div className="border-olive-soft/10 relative border-t">
        <nav aria-label="Catering nach Anlass" className="container-x py-6 text-[0.85rem]">
          <h2 className="mb-3 text-xs font-medium tracking-[0.25em] text-[#f08a3e] uppercase">Catering nach Anlass</h2>
          <ul className="flex flex-wrap gap-x-5">
            {occasionList.map((o) => (
              <li key={o.slug}>
                <Link href={`/anlass/${o.slug}`} className="text-olive-soft/80 inline-flex min-h-11 items-center hover:text-white">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-olive-soft/10 border-t">
        <div className="container-x text-olive-soft/60 flex flex-col gap-3 py-6 pb-24 text-[0.8rem] sm:pb-6 lg:flex-row lg:items-center lg:justify-between">
          <p>© {year} AVA Catering · Dilsah Sever · {s.city}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/impressum" className="inline-flex min-h-11 items-center hover:text-white">Impressum</Link>
            <Link href="/datenschutz" className="inline-flex min-h-11 items-center hover:text-white">Datenschutz</Link>
            <Link href="/admin" className="inline-flex min-h-11 items-center hover:text-white">Login</Link>
          </div>
          <p>
            Webdesign by{' '}
            <a href="https://webnova.ch" target="_blank" rel="noopener" className="text-olive-soft inline-flex min-h-11 items-center underline decoration-olive-soft/40 underline-offset-4 hover:text-white hover:decoration-current">
              webnova.ch
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
