'use client'

import { useEffect } from 'react'
import type { Touch } from '@/lib/attribution'

const KEY = 'ava_src'
const MAX_AGE = 90 * 24 * 3600_000

/**
 * Merkt sich beim ersten Besuch, woher jemand kommt (Werbung, Google, ChatGPT …), damit die Anfrage
 * im Admin die Herkunft zeigt. Bleibt nur im Browser (localStorage), bis ein Formular gesendet wird.
 * Ein neuer Besuch über Werbung oder einen markierten Link (utm_…) ersetzt den alten Eintrag.
 */
export function SourceTracker() {
  useEffect(() => {
    try {
      const url = new URL(window.location.href)
      const q = url.searchParams
      const ref = document.referrer ? new URL(document.referrer).hostname : ''
      const external = ref && ref !== window.location.hostname
      const ad = q.has('gclid') || q.has('gbraid') || q.has('wbraid') ? 'g' : q.has('fbclid') && q.get('utm_medium') ? 'f' : undefined
      const tagged = q.has('utm_source') || !!ad
      const old = readSource()
      const stale = !old || Date.now() - (old.t ?? 0) > MAX_AGE
      const upgrade = external && !old?.s && !old?.r && !old?.ad // bisher «direkt», jetzt mit echter Herkunft
      if (!tagged && !stale && !upgrade) return
      const touch: Touch = {
        s: q.get('utm_source') ?? undefined,
        m: q.get('utm_medium') ?? undefined,
        c: q.get('utm_campaign') ?? undefined,
        r: external ? ref : undefined,
        p: url.pathname,
        ad,
        t: Date.now(),
      }
      localStorage.setItem(KEY, JSON.stringify(touch))
    } catch {
      /* privater Modus o.ä.: ohne Herkunft weiter */
    }
  }, [])
  return null
}

export function readSource(): Touch | null {
  try {
    const v = localStorage.getItem(KEY)
    return v ? (JSON.parse(v) as Touch) : null
  } catch {
    return null
  }
}
