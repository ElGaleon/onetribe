"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

// Marca i titoli h2 e le card delle griglie dentro <main> e le anima quando entrano in vista.
// Le classi vengono aggiunte solo dopo l'idratazione: senza JS la pagina resta tutta visibile.
export function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add("is-in")
          io.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    )

    document.querySelectorAll<HTMLElement>("main h2").forEach((el) => {
      el.classList.add("reveal-title")
      io.observe(el)
    })
    document.querySelectorAll<HTMLElement>("main .grid > :is(a, article)").forEach((el) => {
      const index = Array.from(el.parentElement?.children ?? []).indexOf(el)
      el.style.setProperty("--i", String(index % 6))
      el.classList.add("reveal-card")
      io.observe(el)
    })

    return () => io.disconnect()
  }, [pathname])

  return null
}
