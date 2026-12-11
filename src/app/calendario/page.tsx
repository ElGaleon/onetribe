"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CalendarDays, Clock, MapPin } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { cn } from "@/lib/utils"
import { orderedTeams } from "@/app/squadre/teams-data"
import { events, type CalendarEvent } from "./events-data"

const ALL = "all"

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })

const formatRange = (e: CalendarEvent) =>
  e.endDate ? `${formatDate(e.date)} – ${formatDate(e.endDate)}` : formatDate(e.date)

function EventList({ items }: { items: CalendarEvent[] }) {
  return (
    <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {items.map((e) => (
        <li key={e.id} className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue md:col-span-3">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
            {formatRange(e)}
          </p>
          <div className="md:col-span-9">
            <h3 className="font-display text-2xl uppercase italic leading-none tracking-tight text-white md:text-3xl">
              {e.href ? <Link href={e.href} className="hover:underline">{e.title}</Link> : e.title}
            </h3>
            <p className="mt-2 flex items-start gap-2 text-sm text-white/65">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
              {e.place}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function CalendarioPage() {
  const [team, setTeam] = useState(ALL)
  // La data si legge nel browser: il sito è statico e la pagina si genera una volta sola
  const [today, setToday] = useState<string | null>(null)
  useEffect(() => setToday(new Date().toLocaleDateString("sv-SE")), [])

  const visibleTeams = team === ALL ? orderedTeams : orderedTeams.filter((t) => t.slug === team)
  const visibleEvents = events
    .filter((e) => team === ALL || !e.team || e.team === team)
    .sort((a, b) => a.date.localeCompare(b.date))
  const isPast = (e: CalendarEvent) => (e.endDate ?? e.date) < (today ?? "")
  const upcoming = today ? visibleEvents.filter((e) => !isPast(e)) : []
  const past = today ? visibleEvents.filter(isPast).reverse() : []

  const chip = (value: string, label: string) => (
    <button
      key={value}
      type="button"
      aria-pressed={team === value}
      onClick={() => setTeam(value)}
      className={cn(
        "min-h-11 cursor-pointer rounded-sm border px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80",
        team === value
          ? "border-brand-red bg-brand-red text-white"
          : "border-white/[0.12] text-white/70 hover:border-brand-blue hover:text-white"
      )}
    >
      {label}
    </button>
  )

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <PageHeader
        title="Calendario"
        description="Allenamenti settimanali, tornei ed eventi del club."
        image="/images/onetribe-5.jpg"
      />

      <main>
        <section className="mx-auto max-w-7xl px-4 pt-12 md:px-8">
          <div role="group" aria-label="Filtra per squadra" className="flex flex-wrap gap-2">
            {chip(ALL, "Tutte")}
            {orderedTeams.map((t) => chip(t.slug, t.name))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
            Prossimi <span className="text-brand-blue">eventi</span>
          </h2>
          <div className="mt-10">
            {upcoming.length > 0 ? (
              <EventList items={upcoming} />
            ) : (
              <p className="border-y border-white/[0.08] py-8 text-white/65">
                Nessun evento in programma. Gli annunci escono nelle{" "}
                <Link href="/news" className="text-brand-blue underline underline-offset-4">news</Link>.
              </p>
            )}
          </div>
        </section>

        <section className="hex-surface border-y border-white/[0.08] bg-[#192039] px-4 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
              Allenamenti <span className="text-brand-blue">settimanali</span>
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleTeams.map((t) => (
                <article key={t.id} className="rounded-sm border border-white/[0.08] bg-[#151C34] p-6">
                  <h3 className="font-display text-3xl uppercase italic leading-none tracking-tight text-white">
                    <Link href={`/squadre/${t.slug}`} className="hover:underline">{t.name}</Link>
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">{t.category}</p>
                  <ul className="mt-5 space-y-2 text-sm text-white">
                    {Object.entries(t.schedule).map(([day, time]) => (
                      <li key={day} className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-2">
                        <span className="flex items-center gap-2">
                          <Clock className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                          {day}
                        </span>
                        <span className="text-white/70">{time}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 flex items-start gap-2 text-sm text-white/65">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                    {t.location}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {past.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
            <h2 className="font-display text-4xl uppercase italic leading-none tracking-tight text-white md:text-5xl">
              Eventi passati
            </h2>
            <div className="mt-10">
              <EventList items={past} />
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
