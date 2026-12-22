import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { MobileBar } from '@/components/site/MobileBar'
import { RevealObserver } from '@/components/Reveal'
import { SourceTracker } from '@/components/site/SourceTracker'
import { JsonLd } from '@/components/site/sections'
import { getSettings } from '@/lib/data'
import { businessJsonLd } from '@/lib/seo'
import { seasonalNote } from '@/lib/season'
import { FestiveSnow } from '@/components/site/FestiveSnow'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings()
  const seasonal = seasonalNote()
  return (
    <>
      <JsonLd data={businessJsonLd(s)} />
      <a href="#main" className="bg-orange sr-only z-[60] rounded-full px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Zum Inhalt springen
      </a>
      <FestiveSnow />
      <Header phone={s.phone} email={s.email} whatsapp={s.whatsapp} announcement={s.announcement} seasonal={seasonal && { href: seasonal.href, text: seasonal.text }} />
      <main id="main">{children}</main>
      <Footer s={s} />
      <MobileBar phone={s.phone} whatsapp={s.whatsapp} />
      <RevealObserver />
      <SourceTracker />
    </>
  )
}
