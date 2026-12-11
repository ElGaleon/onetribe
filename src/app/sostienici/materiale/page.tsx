"use client"

import React from "react"
import Image from "next/image"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"

const memberProducts = [
  {
    name: "Divisa Home One Tribe",
    type: "Divisa",
    image: "/images/onetribe-5.jpg",
    description: "Completo gara ufficiale One Tribe con maglia tecnica e pantaloncino coordinato.",
    details: ["Taglie adulto e junior", "Personalizzazione su richiesta", "Disponibilità riservata ai tesserati"],
  },
  {
    name: "Divisa Away One Tribe",
    type: "Divisa",
    image: "/images/onetribe-6.jpg",
    description: "Seconda divisa per allenamenti, trasferte e tornei ufficiali della società.",
    details: ["Tessuto leggero", "Colori sociali", "Acquisto tramite segreteria"],
  },
  {
    name: "Disco Gara One Tribe",
    type: "Disco",
    image: "/images/onetribe-2.jpg",
    description: "Disco da Ultimate con grafica One Tribe, pensato per allenamento e partita.",
    details: ["Peso regolamentare", "Grip da gara", "Disponibile fino a esaurimento"],
  },
  {
    name: "Disco Spirit One Tribe",
    type: "Disco",
    image: "/images/onetribe-3.jpg",
    description: "Edizione sociale dedicata allo Spirit of the Game e alla community bolognese.",
    details: ["Grafica celebrativa", "Ideale per corsi e scuole", "Riservato ai soci"],
  },
]

export default function SociPage() {

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden">
      <Navbar01 />

      <main>
        <PageHeader
          title="Divise"
          accent="e dischi"
          eyebrow="Vendita riservata ai soci"
          description="Catalogo in sola visualizzazione dei materiali disponibili per i tesserati One Tribe. Per disponibilità, taglie e ritiro passa dalla segreteria o dai referenti di squadra."
          image="/images/onetribe-4.jpg"
        />

        <section className="px-4 md:px-8 py-16 md:py-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {memberProducts.map((product) => (
              <article key={product.name} className="overflow-hidden rounded-sm border border-white/[0.08] bg-[#151C34]">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#202847]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
                    {product.type}
                  </span>
                  <h2 className="mt-2 font-display text-4xl uppercase italic leading-none tracking-tight text-white">
                    {product.name}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">{product.description}</p>
                  <ul className="mt-5 space-y-1.5 border-t border-white/[0.08] pt-4 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {product.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
