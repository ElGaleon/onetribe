"use client"

import React from "react"
import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"

export default function SummerCamp() {

  const weeks = [
    { dates: "08 Giugno - 12 Giugno 2026", status: "Iscrizioni Aperte" },
    { dates: "15 Giugno - 19 Giugno 2026", status: "Iscrizioni Aperte" },
    { dates: "22 Giugno - 26 Giugno 2026", status: "Iscrizioni Aperte" },
    { dates: "29 Giugno - 03 Luglio 2026", status: "Ultime Disponibilità" }
  ]

  const features = [
    {
      title: "Ultimate Frisbee & Multisport",
      desc: "Allenamenti giornalieri di Ultimate Frisbee condotti dai campioni di One Tribe, alternati a basket, volley, calcio e giochi d'acqua."
    },
    {
      title: "Pranzo e Merenda Inclusi",
      desc: "Pranzi sani e nutrienti cucinati in loco e due merende giornaliere per mantenere l'energia alta durante tutte le attività."
    },
    {
      title: "Attività all'Aperto",
      desc: "Immersi nel verde del Centro Sportivo Barca, alternando sport sui campi in erba a laboratori ludici e attività all'ombra."
    }
  ]

  // Framer Motion animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15
      }
    }
  }

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <main>

      <PageHeader
        title="Summer"
        accent="camp"
        eyebrow="Camp Estivo 2026"
        description="Sport, amicizia e Spirit of the Game al Centro Barca, con giornate pensate per ragazzi e ragazze."
        image="/images/onetribe-1.jpg"
      />

      {/* Intro Description & Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Left: Text Info */}
          <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
              L&apos;estate con One Tribe
            </h2>
            <div className="font-sans text-muted-foreground space-y-4 text-base leading-relaxed">
              <p>
                Il Summer Camp di One Tribe è l&apos;esperienza estiva ideale per ragazzi e ragazze dagli 8 ai 16 anni. Cinque giorni alla settimana all&apos;insegna dell&apos;attività fisica, del divertimento e della socialità, immersi nel polmone verde del Centro Sportivo Barca di Bologna.
              </p>
              <p>
                I partecipanti avranno l&apos;opportunità unica di imparare e praticare l&apos;Ultimate Frisbee insieme ai nostri campioni e allenatori delle nazionali italiane, alternando l&apos;attività principale con tornei di pallavolo, basket, calcio, e rigeneranti giochi d&apos;acqua.
              </p>
              <p className="text-white font-medium">
                Al centro di ogni nostra giornata poniamo il rispetto reciproco, la cooperazione e lo Spirit of the Game, garantendo un ambiente sicuro, sano e altamente stimolante per tutti.
              </p>
            </div>
          </motion.div>

          {/* Right: Feature Blocks */}
          <motion.div variants={itemVariants} className="lg:col-span-5">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {features.map((feat) => (
                <div key={feat.title} className="py-6">
                  <h3 className="font-display text-3xl uppercase italic leading-none tracking-tight text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Info Box Cards (Logistics) */}
      <section className="hex-surface border-y border-white/[0.08] bg-[#192039] px-4 py-16 md:px-8 md:py-24">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-3 md:gap-12"
        >
          <motion.div variants={itemVariants}>
            <h3 className="font-display text-3xl uppercase italic leading-none tracking-tight text-white">Dove</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Centro Sportivo Barca, Via Raffaello Sanzio, Bologna. Ampi spazi verdi, campi regolamentari e zone d&apos;ombra attrezzate.
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="font-display text-3xl uppercase italic leading-none tracking-tight text-white">Orari e giorni</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Dal Lunedì al Venerdì, dalle 8:30 alle 17:00. <br />
              Servizio di accoglienza anticipata a partire dalle 8:00.
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="font-display text-3xl uppercase italic leading-none tracking-tight text-white">Prezzi e sconti</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Quota settimanale: 140€ (tutto incluso). <br />
              Sconto fratelli/sorelle: 10% sulla seconda quota. Sconto plurisettimanale disponibile.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Roster Weeks Grid & Sign-up CTA */}
      <section className="mx-auto max-w-5xl space-y-12 px-4 py-16 md:px-8 md:py-24">
        
        {/* Weeks status */}
        <div className="space-y-6">
          <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">Settimane disponibili <span className="text-brand-coral">2026</span></h2>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {weeks.map((week, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="flex items-center justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#151C34] p-5"
              >
                <div className="space-y-1">
                  <span className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">Settimana {idx+1}</span>
                  <span className="block font-display text-2xl uppercase italic leading-none tracking-tight text-white">{week.dates}</span>
                </div>
                <span className={`font-sans text-xs font-semibold uppercase tracking-[0.12em] ${
                  week.status.includes("Aperte") ? "text-brand-blue" : "text-brand-coral"
                }`}>
                  {week.status}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Final call to action card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-start justify-between gap-6 rounded-sm border border-white/[0.08] bg-[#151C34] p-6 md:flex-row md:items-center md:p-8"
        >
          <div className="space-y-2">
            <h2 className="font-display text-4xl uppercase italic leading-none tracking-tight text-white md:text-5xl">Riserva un posto per il tuo campione</h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Le iscrizioni si effettuano sul modulo Golee o contattando direttamente la nostra segreteria didattica.
            </p>
          </div>
          <motion.button 
            whileTap={{ scale: 0.98 }}
            onClick={() => window.open("https://moduli.golee.it/bug-asd/tesseramento", "_blank")}
            className="group flex items-center gap-2 px-8 py-3 cursor-pointer rounded-sm bg-brand-red font-display text-xl italic uppercase tracking-wide text-white transition-colors duration-200 hover:bg-[#B23347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
          >
            Iscriviti al Camp
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 duration-200" />
          </motion.button>
        </motion.div>

      </section>

      </main>
      <SiteFooter />

    </div>
  )
}
