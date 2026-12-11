import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { ctaLink } from "@/components/nav-data"

// Banda rossa a tutta larghezza: testo bianco, pulsante bianco con testo navy
export function TryCta() {
  return (
    <section className="bg-brand-red px-4 py-16 md:px-8 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-display text-4xl uppercase italic leading-none tracking-tight text-white md:text-5xl">
            Vuoi provarlo?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90">
            Scegli la squadra: ti diciamo quando sono gli allenamenti.
          </p>
        </div>
        <Link
          href={ctaLink.href}
          className="group inline-flex w-max items-center gap-2 rounded-sm bg-white px-6 py-3 font-display text-xl italic uppercase tracking-wide text-brand-navy transition-colors duration-200 hover:bg-brand-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-red"
        >
          {ctaLink.label}
          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
    </section>
  )
}
