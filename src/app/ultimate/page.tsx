"use client"

import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"


const rules = [
  {
    title: "Niente arbitro",
    body: "Le giocatrici e i giocatori chiamano falli e infrazioni, dialogano e risolvono ogni situazione in campo.",
  },
  {
    title: "Si segna in meta",
    body: "Il punto arriva quando un passaggio viene ricevuto dentro la zona di meta avversaria.",
  },
  {
    title: "Non si corre col disco",
    body: "Chi riceve deve fermarsi, stabilire un piede perno e cercare il passaggio successivo.",
  },
  {
    title: "Sette contro sette",
    body: "All'aperto si gioca con sette atleti per squadra. Indoor e beach usano formati ridotti.",
  },
]

const faqs = [
  {
    q: "Devo saper già giocare?",
    a: "No. Il club ha corsi di avviamento e squadre per ogni fascia d'età: si parte dalle basi.",
  },
  {
    q: "Chi può giocare?",
    a: "Ci sono squadre Open, Women, Mixed e Master, più il settore giovanile con U20, U17 e U15.",
  },
  {
    q: "Come funziona senza arbitro?",
    a: "Sono i giocatori a chiamare falli e infrazioni e a risolverli parlando tra loro: è lo Spirit of the Game.",
  },
  {
    q: "Dove e quando ci si allena?",
    a: "Sedi e orari sono nella pagina di ogni squadra.",
  },
  {
    q: "Come provo?",
    a: "Compila il modulo \"Prova gratis\": scegli la squadra e ti scriviamo noi.",
  },
]

export default function UltimatePage() {
  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <PageHeader
        title="Ultimate"
        description="Si gioca con un disco, in due squadre, senza arbitro: i giocatori decidono da soli."
        image="/images/onetribe-3.jpg"
      />

      <main>
        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
              Regole principali
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-white/70">
              Poche regole rendono il gioco leggibile fin da subito. Il resto nasce da tecnica, scelte e collaborazione.
            </p>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
            {rules.map((rule, i) => (
              <article key={rule.title} className="grid grid-cols-1 gap-2 py-6 md:grid-cols-2 md:gap-8 md:py-7">
                <div>
                  <span className="font-display text-sm italic tracking-widest text-brand-blue">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 font-display text-2xl uppercase italic leading-none tracking-tight text-white md:text-4xl">
                    {rule.title}
                  </h3>
                </div>
                <p className="text-base leading-relaxed text-white/65 md:pt-5">
                  {rule.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-white/[0.08] bg-[#192039] px-4 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-7xl">
                Storia del <span className="text-brand-blue">disco</span>
              </h2>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-8">
              <p>
                Nato alla fine degli anni Sessanta negli Stati Uniti, l&apos;Ultimate Frisbee approda in Italia circa un decennio più tardi, prima a Milano, a Rimini e poi a Bologna.
              </p>
              <p>
                Nel 1979 viene fondata la Federazione Italiana Flying Disc e nel 2015 lo sport viene ufficialmente riconosciuto dal CIO, il Comitato Olimpico Internazionale.
              </p>
              <p>
                Negli ultimi anni l&apos;Ultimate si è diffuso in modo sempre più capillare: oggi le società associate alla Federazione sono numerose e Bologna è uno dei centri più vivi del movimento europeo.
              </p>
              <p className="font-medium text-white">
                Questo sviluppo nasce anche dalla collaborazione tra club, scuole e territori: il disco diventa uno strumento semplice per imparare gioco, rispetto e responsabilità.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl lg:col-span-4">
            Domande <span className="text-brand-blue">frequenti</span>
          </h2>
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-brand-blue transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/65">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-16 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-4xl uppercase italic leading-none tracking-tight text-white md:text-5xl">
              Vuoi provarlo?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Scegli la squadra: ti diciamo quando sono gli allenamenti.
            </p>
          </div>
          <Link
            href="/prova"
            className="group inline-flex w-max items-center gap-2 rounded-sm bg-brand-red px-6 py-3 font-display text-xl italic uppercase tracking-wide text-white transition-colors duration-200 hover:bg-[#B23347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
          >
            Prova gratis
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
