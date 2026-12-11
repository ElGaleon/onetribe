"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { SiteFooter } from "@/components/site-footer"
import { PageHeader } from "@/components/page-header"
import { thumb } from "@/lib/utils"
import { getPlayerPhoto, type TeamData } from "../teams-data"


const PlayerPhoto = ({ name }: { name: string }) => {
  const [hasPhoto, setHasPhoto] = useState(true)
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)

  if (!hasPhoto) {
    return (
      <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_30%,rgba(141,179,229,0.16),rgba(17,23,44,0.9)_65%)]">
        <span className="font-display text-5xl italic tracking-tight text-brand-blue/70">
          {initials}
        </span>
      </div>
    )
  }

  return (
    <Image
      src={thumb(getPlayerPhoto(name))}
      alt={name}
      fill
      sizes="(min-width: 1024px) 14rem, (min-width: 640px) 33vw, 50vw"
      className="object-cover transition-[filter,transform] duration-700 ease-out [@media(hover:hover)]:grayscale group-hover:grayscale-0 group-hover:scale-[1.04]"
      onError={() => setHasPhoto(false)}
    />
  )
}

export function TeamDetailClient({ team, heroImage }: { team: TeamData; heroImage: string }) {
  const hasRoster = team.roster.length > 0
  const coaches = team.coaches.filter((name) => !/in aggiornamento/i.test(name))
  const captains = team.captains

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-clip relative">
      <Navbar01 />

      <PageHeader
        title={team.name}
        eyebrowClassName="text-brand-blue"
        eyebrow={team.category}
        description={team.desc}
        image={heroImage}
        imageAlt={`Squadra ${team.name}`}
      />

      <main className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            <div className="divide-y divide-white/[0.08] rounded-sm border border-white/[0.08] bg-[#151C34]">
              <InfoSection title="Allenamenti">
                <p className="text-sm font-semibold text-white">{team.location}</p>
                <ScheduleList schedule={team.schedule} />
              </InfoSection>

              {(coaches.length > 0 || captains.length > 0) && (
                <div className="grid divide-white/[0.08] sm:grid-cols-2 sm:divide-x">
                  {coaches.length > 0 && (
                    <InfoSection title="Staff tecnico">
                      <List items={coaches} />
                    </InfoSection>
                  )}
                  {captains.length > 0 && (
                    <InfoSection title="Capitani">
                      <List items={captains} />
                    </InfoSection>
                  )}
                </div>
              )}

              {team.palmares.length > 0 && (
                <InfoSection title="Palmarès">
                  <List items={team.palmares} />
                </InfoSection>
              )}
            </div>

            <Link
              href="/prova"
              className="group flex items-center justify-between gap-4 rounded-sm bg-brand-red p-5 text-white transition-colors duration-200 hover:bg-brand-red/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
            >
              <span>
                <span className="block font-display text-2xl uppercase italic leading-none tracking-tight">
                  Gioca con noi
                </span>
                <span className="mt-1 block text-sm text-white/80">Vieni a provare un allenamento gratis.</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </Link>
          </aside>

          <div className="space-y-8 lg:col-span-7">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
              Roster
            </h2>

            {hasRoster ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                {team.roster.map((player) => {
                  const isCaptain = captains.includes(player.name)

                  return (
                    <article
                      key={player.name}
                      className={`group relative overflow-hidden rounded-sm border transition-colors duration-200 ${
                        isCaptain
                          ? "border-brand-red bg-brand-red"
                          : "border-white/[0.08] bg-[#151C34] hover:border-brand-blue/40"
                      }`}
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-brand-navy">
                        <PlayerPhoto name={player.name} />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#11172C] via-[#11172C]/20 to-transparent" />
                        <span className="absolute bottom-2 left-3 font-display text-5xl italic leading-none tracking-tight text-white transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                          {player.number}
                        </span>
                        {isCaptain && (
                          <span className="absolute right-2 top-2 rounded-sm bg-brand-red px-1.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white">
                            C
                          </span>
                        )}
                      </div>
                      <div className="p-3">
                        <span className="block font-sans text-sm font-semibold leading-snug text-white">
                          {player.name}
                        </span>
                      </div>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="rounded-sm border border-dashed border-white/[0.12] p-8 text-sm text-muted-foreground">
                Roster, staff e capitani saranno pubblicati appena confermati.
              </div>
            )}
          </div>
        </section>

        <Link
          href="/squadre"
          className="mt-16 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Tutte le squadre
        </Link>
      </main>
      <SiteFooter />
    </div>
  )
}

const InfoSection = ({ children, title }: { children: React.ReactNode; title: string }) => (
  <section className="space-y-3 p-5">
    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">{title}</h2>
    {children}
  </section>
)

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-1.5 text-sm text-muted-foreground">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
)

const ScheduleList = ({ schedule }: { schedule: Record<string, string> }) => (
  <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
    {Object.entries(schedule).map(([day, time]) => (
      <div key={day} className="flex items-center justify-between gap-4 py-2.5">
        <dt className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">{day}</dt>
        <dd className="text-right text-sm font-semibold text-white">{time}</dd>
      </div>
    ))}
  </dl>
)
