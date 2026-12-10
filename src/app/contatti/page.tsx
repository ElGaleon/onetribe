"use client"

import { useState } from "react"
import { Mail, MapPin, Clock, Send, type LucideIcon } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { fieldClass, labelClass } from "@/components/form-styles"

const FORM_TO = "info@bugasd.it"

const contacts: { icon: LucideIcon; label: string; lines: React.ReactNode[] }[] = [
  {
    icon: Mail,
    label: "E-mail",
    lines: [
      <a key="m" href="mailto:info@onetribebologna.it" className="underline-offset-4 hover:text-brand-blue hover:underline">info@onetribebologna.it</a>,
      <span key="p" className="text-white/60">PEC: <a href="mailto:bug.asd@pec.it" className="underline-offset-4 hover:text-brand-blue hover:underline">bug.asd@pec.it</a></span>,
    ],
  },
  {
    icon: MapPin,
    label: "Sede legale BUG ASD",
    lines: ["Via Rumpianesi 77", "40011 Anzola dell'Emilia (BO)"],
  },
  {
    icon: Clock,
    label: "Segreteria",
    lines: ["Lunedì e mercoledì, 17:00–19:30", <span key="r" className="text-white/60">Risposte e-mail entro 48 ore</span>],
  },
]

const boardMembers = [
  { name: "Piero Pisano", role: "Presidente" },
  { name: "Sergio Albertazzi", role: "Vicepresidente" },
  { name: "Silvia Bargellini", role: "Tesoriere" },
  { name: "Chiara Neri", role: "Segretario Generale" },
  { name: "Matteo Sandri", role: "Consigliere" },
  { name: "Elena Rossi", role: "Consigliere" },
  { name: "Luca Bianchi", role: "Consigliere" },
]

export default function Contatti() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = String(f.get("subject") || "Messaggio dal sito")
    const body = `${f.get("message")}\n\n—\n${f.get("name")}\n${f.get("email")}`
    window.location.href = `mailto:${FORM_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <main>
        <PageHeader
          title="Contatti"
          description="Scrivici: la segreteria risponde entro 48 ore."
          image="/images/onetribe-6.jpg"
        />

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
                Dove trovarci
              </h2>
              <dl className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {contacts.map(({ icon: Icon, label, lines }) => (
                  <div key={label} className="flex gap-4 py-6">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-brand-blue" aria-hidden />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">{label}</dt>
                      {lines.map((line, i) => (
                        <dd key={i} className="mt-1.5 text-base leading-snug text-white">{line}</dd>
                      ))}
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <form id="form" onSubmit={onSubmit} className="scroll-mt-24 rounded-sm border border-white/[0.08] bg-[#151C34] p-6 md:p-10">
                <h2 className="font-display text-4xl uppercase italic leading-none tracking-tight text-white md:text-5xl">
                  Scrivici
                </h2>
                <p className="mt-3 text-sm text-white/60">Il messaggio arriva a {FORM_TO}.</p>

                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>Nome</label>
                    <input id="name" name="name" required autoComplete="name" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>E-mail</label>
                    <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="subject" className={labelClass}>Oggetto</label>
                    <input id="subject" name="subject" required className={fieldClass} />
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
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.08] bg-[#192039] px-4 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div>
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
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
