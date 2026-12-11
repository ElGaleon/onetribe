import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { sponsors } from "./sponsors-data"

const CODICE_FISCALE = "04140151202"

const buttonClass =
  "group inline-flex w-max items-center gap-2 rounded-sm bg-brand-red px-6 py-3 font-display text-xl italic uppercase tracking-wide text-white transition-colors duration-200 hover:bg-[#B23347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"

export const metadata: Metadata = {
  title: "Sostienici",
  description: "Sponsor e partner di One Tribe Bologna: come diventare sponsor, 5×1000 e donazioni.",
}

export default function SostieniciPage() {
  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <PageHeader
        title="Sostienici"
        description="Sponsor, 5×1000 e donazioni: così One Tribe porta lo sport a più ragazzi."
        image="/images/onetribe-6.jpg"
      />

      <main>
        <section className="bg-brand-red px-4 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-10 font-display text-4xl uppercase italic leading-none text-brand-navy md:text-5xl">
              Sponsor e partner
            </h2>
            <div className="grid grid-cols-2 items-center gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-5">
              {sponsors.map((sponsor) => (
                <Image
                  key={sponsor.name}
                  src={sponsor.url}
                  alt={sponsor.name}
                  width={180}
                  height={180}
                  sizes="(min-width: 768px) 12rem, 50vw"
                  className="mx-auto h-28 w-auto object-contain mix-blend-multiply grayscale contrast-150 transition duration-300 hover:mix-blend-normal hover:grayscale-0 hover:contrast-100"
                />
              ))}
            </div>
          </div>
        </section>

        <section id="diventa-sponsor" className="mx-auto grid max-w-7xl scroll-mt-24 grid-cols-1 gap-10 px-4 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl lg:col-span-5">
            Diventa <span className="text-brand-blue">sponsor</span>
          </h2>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-7">
            <p>
              Con oltre 200 atleti, dalle scuole alla prima squadra, One Tribe è una delle società più grandi d&apos;Europa. Sostenerci vuol dire essere presenti in campo, ai tornei e nelle nostre iniziative con i ragazzi.
            </p>
            <p>
              Scrivici: costruiamo insieme la forma di collaborazione più adatta alla tua attività.
            </p>
            <Link
              href="/contatti#form"
              className={buttonClass}
            >
              Contattaci
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </section>

        <section id="donazioni" className="hex-surface scroll-mt-24 border-y border-white/[0.08] bg-[#192039] px-4 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl lg:col-span-5">
              5×1000 e <span className="text-brand-blue">donazioni</span>
            </h2>
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h3 className="font-display text-3xl uppercase italic leading-none tracking-tight text-white">5×1000</h3>
                <p className="mt-3 text-base leading-relaxed text-white/70">
                  Nella dichiarazione dei redditi firma nel riquadro dedicato alle associazioni sportive dilettantistiche e indica il codice fiscale di BUG ASD. Non costa nulla.
                </p>
                <p className="mt-4 inline-block rounded-sm border border-white/[0.08] bg-[#151C34] px-5 py-3 font-display text-3xl italic tracking-wide text-white">
                  {CODICE_FISCALE}
                </p>
              </div>
              <div>
                <h3 className="font-display text-3xl uppercase italic leading-none tracking-tight text-white">Donazioni</h3>
                <p className="mt-3 text-base leading-relaxed text-white/70">
                  Per sostenere il club con una donazione scrivi alla segreteria: ti diamo le coordinate per versarla.
                </p>
                <Link
                  href="/contatti#form"
                  className="mt-4 inline-flex min-h-11 items-center border-b border-white/30 text-xs font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-brand-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
                >
                  Scrivi alla segreteria
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-16 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-4xl uppercase italic leading-none tracking-tight text-white md:text-5xl">
              Divise e dischi
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Il materiale ufficiale One Tribe, riservato ai tesserati.
            </p>
          </div>
          <Link href="/sostienici/materiale" className={buttonClass}>
            Guarda il materiale
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
