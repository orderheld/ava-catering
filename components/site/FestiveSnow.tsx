'use client'

import { useEffect, useRef } from 'react'
import { isFestive } from '@/lib/season'

/**
 * Nur vom 1. Dezember bis 10. Januar (lib/season.ts), Datum wird im Browser geprüft.
 * Dezenter Schneefall für die Festtage: wenige, feine Flocken in Gold und Weiss, langsam und ruhig.
 * Nur im ersten Bildschirm sichtbar (blendet beim Scrollen aus), ohne Bewegung bei «Bewegung reduzieren»,
 * pausiert in Hintergrund-Tabs. Klicks gehen durch (pointer-events: none).
 */
export function FestiveSnow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || !isFestive() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; a: number; gold: boolean; star: boolean; rot: number }
    let flakes: Flake[] = []

    const make = (y?: number): Flake => {
      const star = Math.random() < 0.12
      return {
        x: Math.random() * w,
        y: y ?? Math.random() * h,
        r: star ? 3.2 + Math.random() * 2.4 : 0.8 + Math.random() * 1.7,
        vy: 0.18 + Math.random() * 0.32,
        sway: 0.25 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        a: star ? 0.35 + Math.random() * 0.25 : 0.35 + Math.random() * 0.45,
        gold: Math.random() < 0.7,
        star,
        rot: Math.random() * Math.PI,
      }
    }
    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(70, Math.max(26, (w * h) / 26000)))
      flakes = Array.from({ length: n }, () => make())
    }
    const drawStar = (f: Flake) => {
      ctx.save()
      ctx.translate(f.x, f.y)
      ctx.rotate(f.rot)
      ctx.lineWidth = 0.8
      ctx.lineCap = 'round'
      ctx.beginPath()
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3
        ctx.moveTo(0, 0)
        ctx.lineTo(Math.cos(ang) * f.r, Math.sin(ang) * f.r)
      }
      ctx.stroke()
      ctx.restore()
    }

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(48, now - last) / 16.7
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.phase += 0.012 * dt
        f.y += f.vy * dt
        f.x += Math.sin(f.phase) * f.sway * 0.35 * dt
        if (f.star) f.rot += 0.002 * dt
        if (f.y > h + 8) Object.assign(f, make(-8))
        // Unten sanft ausblenden
        const fade = Math.min(1, Math.max(0, (h - f.y) / (h * 0.35)))
        const col = f.gold ? `rgba(184,149,90,${f.a * fade})` : `rgba(255,255,255,${f.a * fade})`
        if (f.star) {
          ctx.strokeStyle = col
          drawStar(f)
        } else {
          ctx.fillStyle = col
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(tick)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start())
    const onScroll = () => {
      canvas.style.opacity = String(Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.9)))
    }

    resize()
    onScroll()
    // Erst nach dem ersten Bild starten, damit die Seite nicht langsamer lädt
    const idle = window.setTimeout(start, 900)
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearTimeout(idle)
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[100svh] w-full transition-opacity duration-300" />
}
