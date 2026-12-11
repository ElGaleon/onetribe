"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { thumb } from "@/lib/utils"
import { getTeamPhoto, orderedTeams, type TeamData } from "./teams-data"


const TeamCardImage = ({ team }: { team: TeamData }) => {
  const [hasTeamPhoto, setHasTeamPhoto] = useState(true)

  return (
    <div className="relative aspect-[16/11] overflow-hidden bg-[#202847]">
      <Image
        src={thumb(hasTeamPhoto ? getTeamPhoto(team.name) : team.image)}
        alt={`Squadra ${team.name}`}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
        onError={() => setHasTeamPhoto(false)}
      />
    </div>
  )
}

export default function Squadre() {
  const agonisticTeams = orderedTeams.slice(0, 4)
  const youthTeams = orderedTeams.slice(4)

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <PageHeader
        title="Squadre"
        description="Da chi ha undici anni e prende il disco in mano per la prima volta a chi punta al titolo. Maschile, femminile o mixed, in One Tribe trovi la squadra giusta per giocare, imparare e crescere insieme."
        image="/images/squadre-copertina.jpg"
        imageAlt="Huddle di una squadra One Tribe prima della partita"
      />

      <main className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <section className="space-y-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
                Agonistico
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Le squadre che giocano campionati e tornei.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {agonisticTeams.map((team) => (
              <TeamOverviewCard key={team.id} team={team} />
            ))}
          </div>
        </section>

        <section className="mt-20 space-y-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
                Giovanili
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Le squadre per ragazzi e ragazze.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {youthTeams.map((team) => (
              <TeamOverviewCard key={team.id} team={team} />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

const TeamOverviewCard = ({ team }: { team: TeamData }) => {
  return (
    <Link
      href={`/squadre/${team.slug}`}
      className="card-fill group block overflow-hidden rounded-sm border border-white/[0.08] bg-[#151C34] no-underline transition-colors duration-200 hover:border-brand-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
    >
      <TeamCardImage team={team} />
      <div className="p-5">
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {team.category}
        </span>
        <h3 className="mt-2 font-display text-5xl uppercase italic leading-none tracking-tight text-white group-hover:underline">
          {team.name}
        </h3>
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-white/70">{team.desc}</p>
      </div>
    </Link>
  )
}
