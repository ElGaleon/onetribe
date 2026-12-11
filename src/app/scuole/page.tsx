"use client"

import { useState } from "react"
import { Send } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { fieldClass, labelClass } from "@/components/form-styles"

const FORM_TO = "segreteria@bugasd.it"

const roles: Record<string, string> = {
  docente: "Docente Scienze Motorie",
  dirigente: "Dirigente Scolastico",
  genitore: "Rappresentante Genitori / Studenti",
  altro: "Altro",
}

export default function Scuole() {
  const [sent, setSent] = useState(false)


  const collaboratingSchools = [
    "Liceo Scientifico A. B. Sabin (Bologna)",
    "Liceo Classico L. Galvani (Bologna)",
    "Istituto di Istruzione Superiore Belluzzi-Fioravanti (Bologna)",
    "Liceo Scientifico N. Copernico (Bologna)",
    "Scuola Media Statale Salvo D'Acquisto (Bologna)",
    "Istituto Comprensivo di Casalecchio di Reno",
    "Istituto Comprensivo di Anzola dell'Emilia",
    "Liceo Scientifico E. Fermi (Bologna)"
  ]

  const tournaments = [
    {
      title: "Torneo delle Scuole di Bologna - Ultimate Camp",
      date: "Maggio",
      desc: "L'evento culmine dell'anno scolastico, in cui oltre 500 studenti delle scuole medie e superiori si sfidano sui campi del Centro Barca per aggiudicarsi il titolo cittadino e il prestigioso Premio Spirit of the Game."
    },
    {
      title: "Campionati Studenteschi Regionali",
      date: "Aprile",
      desc: "Torneo ufficiale in collaborazione con l'Ufficio Scolastico Regionale, valido per la qualificazione alle fasi nazionali dei campionati studenteschi di Flying Disc."
    }
  ]

  // Il sito non ha un backend: la richiesta parte dal client di posta dell'utente.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = [
      `Nome e cognome: ${f.get("name")}`,
      `E-mail: ${f.get("email")}`,
      `Istituto: ${f.get("school")}`,
      `Ruolo: ${roles[String(f.get("role"))] ?? f.get("role")}`,
      "",
      f.get("message"),
    ].join("\n")
    window.location.href = `mailto:${FORM_TO}?subject=${encodeURIComponent("Progetto scuole One Tribe")}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <main>

      <PageHeader
        title="Progetto"
        accent="scuole"
        description="Portiamo l'Ultimate Frisbee nelle scuole di Bologna, con lezioni e tornei."
        image="/images/onetribe-5.jpg"
      />

      {/* Intro Description & Mission */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-12">
        
        {/* Left Column: Description */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
            Di cosa si tratta
          </h2>
          <div className="font-sans text-muted-foreground space-y-4 text-base leading-relaxed">
            <p>
              BUG ASD promuove attivamente la disciplina dell&apos;Ultimate Frisbee all&apos;interno delle scuole secondarie di primo e secondo grado del territorio bolognese. Attraverso moduli didattici tenuti dai nostri tecnici qualificati, offriamo agli studenti l&apos;opportunità di conoscere uno sport dinamico, divertente ed altamente educativo.
            </p>
            <p>
              I nostri laboratori scolastici si integrano con le ore di Scienze Motorie e prevedono lezioni pratiche incentrate sulle tecniche di lancio, sulle regole del gioco e sullo sviluppo delle capacità coordinative. Il nostro operato culmina ogni anno con l&apos;organizzazione di tornei interscolastici che vedono sfidarsi centinaia di studenti.
            </p>
            <p className="text-white font-medium">
              Attualmente collaboriamo con oltre 15 istituti scolastici a Bologna, Casalecchio di Reno e Anzola dell&apos;Emilia, coinvolgendo migliaia di ragazzi e ragazze.
            </p>
          </div>
        </div>

        {/* Right Column: Mission & Values */}
        <div className="space-y-6 rounded-sm border border-white/[0.08] bg-[#151C34] p-6 lg:col-span-5">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
            I nostri pilastri educativi
          </h3>
          
          <div className="space-y-6 divide-y divide-white/[0.08] [&>div:not(:first-child)]:pt-6">
            <div>
              <div>
                <h4 className="font-display text-2xl uppercase italic leading-none tracking-tight text-white">Spirit of the Game</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  L&apos;Ultimate si basa sull&apos;assenza dell&apos;arbitro: i giocatori stessi risolvono le infrazioni in campo nel massimo fair play. Questo educa all&apos;onestà e all&apos;autoregolazione.
                </p>
              </div>
            </div>

            <div>
              <div>
                <h4 className="font-display text-2xl uppercase italic leading-none tracking-tight text-white">Inclusione e Genere</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  La formula mista (Co-Ed) e l&apos;assenza di contatto fisico riducono le barriere motorie e relazionali, permettendo a tutti i ragazzi e ragazze di competere su base paritaria.
                </p>
              </div>
            </div>

            <div>
              <div>
                <h4 className="font-display text-2xl uppercase italic leading-none tracking-tight text-white">Risoluzione dei Conflitti</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Il processo di discussione e conciliazione diretta in campo stimola l&apos;autonomia comunicativa e la negoziazione pacifica dei conflitti.
                </p>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Tornei e scuole */}
      <section className="hex-surface border-y border-white/[0.08] bg-[#192039] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">Tornei scolastici</h2>
            <ul className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {tournaments.map((t) => (
                <li key={t.title} className="py-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">{t.date}</p>
                  <h3 className="mt-3 font-display text-3xl uppercase italic leading-none tracking-tight text-white md:text-4xl">{t.title}</h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">{t.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl uppercase italic leading-none tracking-tight text-white md:text-5xl">Scuole in collaborazione</h2>
            <ul className="mt-10 border-t border-white/[0.08]">
              {collaboratingSchools.map((school) => (
                <li key={school} className="border-b border-white/[0.08] py-3 text-sm text-white/80">{school}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Form for PE Teachers */}
      <section className="mx-auto max-w-4xl px-4 py-16 md:px-8 md:py-24">
        <form onSubmit={onSubmit} className="rounded-sm border border-white/[0.08] bg-[#151C34] p-6 md:p-10">
          <h2 className="font-display text-4xl uppercase italic leading-none tracking-tight text-white md:text-5xl">
            Attiva un progetto nella tua scuola
          </h2>
          <p className="mt-3 text-sm text-white/60">Sei un docente o un dirigente? Il messaggio arriva a {FORM_TO}.</p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>Nome e cognome</label>
              <input id="name" name="name" required autoComplete="name" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>E-mail</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="school" className={labelClass}>Istituto</label>
              <input id="school" name="school" required autoComplete="organization" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="role" className={labelClass}>Ruolo</label>
              <select id="role" name="role" defaultValue="docente" className={fieldClass}>
                {Object.entries(roles).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="message" className={labelClass}>Messaggio</label>
              <textarea id="message" name="message" required rows={6} className={`${fieldClass} resize-y`} />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-sm bg-brand-red px-8 py-3 font-display text-xl italic uppercase tracking-wide text-white transition-colors duration-200 hover:bg-[#B23347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
            >
              Invia
              <Send className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </button>
            {sent && (
              <p role="status" className="text-sm text-white/70">
                Si apre il tuo programma di posta. Non si apre? Scrivi a{" "}
                <a href={`mailto:${FORM_TO}`} className="text-brand-blue underline underline-offset-4">{FORM_TO}</a>.
              </p>
            )}
          </div>
        </form>
      </section>

      </main>
      <SiteFooter />

    </div>
  )
}
