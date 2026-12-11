"use client"

import { useState } from "react"
import { Send } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { fieldClass, labelClass } from "@/components/form-styles"
import { FORM_TO } from "@/lib/site"
import { orderedTeams } from "@/app/squadre/teams-data"

const NOT_SURE = "Non so, consigliatemi"

export default function ProvaPage() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `Vorrei provare un allenamento.\nSquadra: ${f.get("team")}\n\n—\n${f.get("name")}\n${f.get("email")}`
    window.location.href = `mailto:${FORM_TO}?subject=${encodeURIComponent("Vieni a provare")}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <main>
        <PageHeader
          title="Vieni a provare"
          description="Il primo allenamento è gratuito. Scegli la squadra, ti scriviamo noi."
          image="/images/onetribe-4.jpg"
        />

        <section className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
          <form onSubmit={onSubmit} className="rounded-sm border border-white/[0.08] bg-[#151C34] p-6 md:p-10">
            <div className="grid grid-cols-1 gap-5">
              <div>
                <label htmlFor="team" className={labelClass}>Squadra</label>
                <select id="team" name="team" required defaultValue="" className={fieldClass}>
                  <option value="" disabled>Scegli…</option>
                  <option>{NOT_SURE}</option>
                  {orderedTeams.map((team) => (
                    <option key={team.id} value={`${team.name} (${team.category})`}>
                      {team.name} · {team.category}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="name" className={labelClass}>Nome</label>
                <input id="name" name="name" required autoComplete="name" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>E-mail</label>
                <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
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
