import Link from "next/link"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { orderedTeams } from "@/app/squadre/teams-data"

// shortcut: un risultato vero contiene un anno o un piazzamento (cifre); i segnaposto no. Passare a un campo dedicato quando i dati crescono.
const teamsWithResults = orderedTeams
  .map((team) => ({ team, results: team.palmares.filter((p) => /\d/.test(p)) }))
  .filter(({ results }) => results.length > 0)

export default function RisultatiPage() {
  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <PageHeader
        title="Risultati e palmarès"
        description="I titoli e i piazzamenti delle nostre squadre."
        image="/images/onetribe-7.jpg"
      />

      <main>
        <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {teamsWithResults.map(({ team, results }) => (
              <article key={team.id} className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <h2 className="font-display text-4xl uppercase italic leading-none tracking-tight text-white md:text-5xl">
                    {team.name}
                  </h2>
                  <Link
                    href={`/squadre/${team.slug}`}
                    className="mt-3 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue underline-offset-4 hover:underline"
                  >
                    Vai alla squadra
                  </Link>
                </div>
                <ul className="space-y-3 md:col-span-8">
                  {results.map((r) => (
                    <li key={r} className="border-b border-white/[0.06] pb-3 text-base text-white last:border-0">
                      {r}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/65">Gli altri risultati sono in aggiornamento.</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
