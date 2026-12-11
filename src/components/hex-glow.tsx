"use client"

import { useEffect } from "react"

// Alimenta --mx/--my (coordinate locali) su .hex-surface e .card-fill: il CSS ci disegna glow ed esagoni.
// Sulle .hex-surface il punto segue il cursore con easing. Solo con puntatore preciso e senza prefers-reduced-motion.
export function HexGlow() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return

    let surface: HTMLElement | null = null
    let tx = 0, ty = 0, x = 0, y = 0
    let raf = 0

    const tick = () => {
      if (!surface) { raf = 0; return }
      x += (tx - x) * 0.14
      y += (ty - y) * 0.14
      surface.style.setProperty("--mx", `${x}px`)
      surface.style.setProperty("--my", `${y}px`)
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0
    }

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element
      const next = target.closest<HTMLElement>(".hex-surface")
      if (next) {
        const r = next.getBoundingClientRect()
        tx = e.clientX - r.left
        ty = e.clientY - r.top
        if (next !== surface) { surface = next; x = tx; y = ty }
        if (!raf) raf = requestAnimationFrame(tick)
      }

      const card = target.closest<HTMLElement>(".card-fill")
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty("--mx", `${e.clientX - r.left}px`)
        card.style.setProperty("--my", `${e.clientY - r.top}px`)
      }
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
