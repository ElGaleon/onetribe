import type { Metadata } from "next"
import Link from "next/link"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"

const values = [
  { title: "Gioco", body: "Lo sport come esperienza da vivere in tutte le sue forme, dalla prima volta con un disco alla competizione." },
  { title: "Rispetto", body: "Si gioca senza arbitro: ognuno risponde delle proprie chiamate e ascolta quelle degli altri." },
  { title: "Responsabilità", body: "Dentro la squadra ognuno ha un ruolo e un compito, dai più giovani alla prima squadra." },
  { title: "Comunità", body: "Allenamenti, viaggi e tornei: ogni atleta trova il proprio spazio e cresce insieme agli altri." },
]

// Sezione nascosta: metti true per riattivarla.
const showBoard = false

const boardMembers = [
  { name: "Piero Pisano", role: "Presidente" },
  { name: "Sergio Albertazzi", role: "Vicepresidente" },
  { name: "Silvia Bargellini", role: "Tesoriere" },
  { name: "Chiara Neri", role: "Segretario Generale" },
  { name: "Matteo Sandri", role: "Consigliere" },
  { name: "Elena Rossi", role: "Consigliere" },
  { name: "Luca Bianchi", role: "Consigliere" },
]

export const metadata: Metadata = {
  title: "Il Club",
  description: "Storia e valori di One Tribe Bologna, società BUG ASD.",
}

export default function ClubPage() {
  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <PageHeader
        title="Il Club"
        description="Dagli Alligators del 2009 a One Tribe: la storia e le persone della società."
        image="/images/onetribe-1.jpg"
      />

      <main>
        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-7xl lg:col-span-5">
            Chi <span className="text-brand-blue">siamo</span>
          </h2>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-7">
            <p>
              A settembre 2009 Piero Pisano, Sergio Albertazzi e Silvia Bargellini fondarono gli Alligators, un gruppo di ragazzi e ragazze delle superiori con la passione per un disco di plastica.
            </p>
            <p>
              Allora, a vestire la maglia della squadra erano poco più di 10 atleti. Nel tempo, i numeri ed il livello di gioco sono cresciuti esponenzialmente, portando la squadra Alligators ad una riorganizzazione e alla decisione di costituire una nuova associazione sportiva dilettantistica.
            </p>
            <p className="font-medium text-white">
              Così nel luglio 2023 nasce la squadra One Tribe, che con i suoi oltre 200 atleti suddivisi tra squadre agonistiche e corsi di avviamento è la prima società in Italia e una delle maggiori in Europa.
            </p>
          </div>
        </section>

        <section className="hex-surface border-y border-white/[0.08] bg-[#192039] px-4 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
              Valori
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => (
                <article key={v.title} className="rounded-sm border border-white/[0.08] bg-[#151C34] p-6">
                  <h3 className="font-display text-3xl uppercase italic leading-none tracking-tight text-white">{v.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/65">{v.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {showBoard && (
          <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
              Consiglio direttivo
            </h2>
            <ul className="mt-10 grid grid-cols-1 gap-x-16 md:grid-cols-2">
              {boardMembers.map((m) => (
                <li key={m.name} className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] py-4">
                  <span className="font-bold text-white">{m.name}</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60">{m.role}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-white/65">
              Gli allenatori di ogni squadra sono nelle{" "}
              <Link href="/squadre" className="text-brand-blue underline underline-offset-4">pagine delle squadre</Link>.
            </p>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
