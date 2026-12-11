import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { teams } from "@/app/squadre/teams-data"

const youthTeams = ["u15", "u17", "u20"].map((id) => teams[id])

const pathway = [
  { label: "Scuole", href: "/scuole", body: "Le lezioni e i tornei scolastici sono il primo incontro con il disco." },
  { label: "Camp estivi", href: "/camp", body: "Una settimana di Ultimate e sport per ragazzi dagli 8 ai 16 anni." },
  { label: "U15 · U17 · U20", href: "/squadre", body: "Le squadre giovanili, con allenamenti e campionati." },
  { label: "Prime squadre", href: "/squadre", body: "Open, Women e Mixed: il punto di arrivo del percorso." },
]

const buttonClass =
  "group inline-flex w-max items-center gap-2 rounded-sm bg-brand-red px-6 py-3 font-display text-xl italic uppercase tracking-wide text-white transition-colors duration-200 hover:bg-[#B23347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"

export default function GiovaniPage() {
  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <PageHeader
        title="Settore"
        accent="giovanile"
        description="Nel 2026 One Tribe ha vinto il titolo italiano in tutte le categorie giovanili: U15, U17 e U20."
        image="/images/onetribe-7.jpg"
      />

      <main>
        <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
          <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
            Le <span className="text-brand-blue">squadre</span>
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {youthTeams.map((team) => (
              <Link
                key={team.id}
                href={`/squadre/${team.slug}`}
                className="card-fill group flex flex-col rounded-sm border border-white/[0.08] bg-[#151C34] p-6 no-underline transition-colors duration-200 hover:border-brand-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
              >
                <h3 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white">{team.name}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/70">{team.desc}</p>
                <span className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">Vai alla squadra</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/65">
            La storia dei titoli è nell&apos;articolo{" "}
            <Link href="/news/one-tribe-tetto-italia" className="text-brand-blue underline underline-offset-4">One Tribe sul tetto di Italia</Link>.
          </p>
        </section>

        <section className="border-y border-white/[0.08] bg-[#192039] px-4 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
              Dalle scuole alla <span className="text-brand-blue">prima squadra</span>
            </h2>
            <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pathway.map((step, i) => (
                <li key={step.label}>
                  <Link
                    href={step.href}
                    className="block h-full rounded-sm border border-white/[0.08] bg-[#151C34] p-6 no-underline transition-colors duration-200 hover:border-brand-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
                  >
                    <span className="font-display text-sm italic tracking-widest text-brand-blue">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 font-display text-3xl uppercase italic leading-none tracking-tight text-white">{step.label}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-white/65">{step.body}</p>
                  </Link>
                </li>
              ))}
            </ol>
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
          <Link href="/prova" className={buttonClass}>
            Prova gratis
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
