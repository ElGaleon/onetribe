"use client"

import React, { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, MapPin, Navigation } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { defaultArticles } from "../articles-data"
import { SiteFooter } from "@/components/site-footer"
import { thumb } from "@/lib/utils"

const narrativeTerms = [
  "One Tribe",
  "titolo italiano",
  "categorie giovanili",
  "Under 15",
  "Under 17",
  "Under 20",
  "U20 Red",
  "U20 White",
  "U17 Red",
  "U15 Red",
  "bronzo",
  "Spirito del Gioco",
  "scudetto",
  "finale",
  "imbattuti",
  "fatto la storia",
  "Welcome to the Jungle",
  "School Edition",
  "One Tribe",
  "75 ragazze e ragazzi",
  "Sasso Marconi",
  "Borgonuovo",
  "MVP maschile",
  "MVP femminile",
  "Lorenzo Pighini",
  "Emma Moscato",
  "movimento giovanile",
  "Ultimate Frisbee",
  "Open Day",
  "Allenamenti liberi",
  "U15 Red",
  "U15 Blue",
  "U15",
  "U17",
  "U20 Red",
  "U20 Blue",
  "U20",
  "Mista",
  "Master",
  "Femminile",
  "Anzola",
  "Campo sportivo Anzola",
  "Campo Borgonuovo",
  "Stadio Nobile",
  "Casalecchio",
  "San Biagio",
  "Battiferro/Borgonuovo",
  "Marco Dellavedova",
  "Direttore tecnico",
]

const highlightNarrative = (text: string) => {
  const pattern = new RegExp(`(${narrativeTerms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi")

  return text.split(pattern).map((part, index) => {
    const isMatch = narrativeTerms.some((term) => term.toLowerCase() === part.toLowerCase())

    if (!isMatch) {
      return part
    }

    return (
      <strong key={`${part}-${index}`} className="font-semibold text-white">
        {part}
      </strong>
    )
  })
}

const sectionMedia: Record<string, { src: string; alt: string }> = {
  "Under 20 - il risultato è attesissimo": {
    src: "/images/news/one-tribe-u20-scudetto.jpg",
    alt: "One Tribe Under 20 con le medaglie",
  },
  "Under 17 - il dominio assoluto": {
    src: "/images/news/one-tribe-u17-scudetto.jpg",
    alt: "One Tribe Under 17 con le medaglie",
  },
  "Under 15 - una finale da spettacolo": {
    src: "/images/news/one-tribe-u15-scudetto.jpg",
    alt: "One Tribe Under 15 con le medaglie",
  },
}

const editorialSectionTitles = new Set([
  "Allenamenti liberi",
  "Per contattare",
  "Welcome to the Jungle - School Edition",
  "Una festa dello sport",
  "In campo",
  "Premi e riconoscimenti",
  "Il valore della giornata",
  "Grazie alla tribù",
])

const scheduleTeamNames = [
  "U15 Red",
  "U15 Blue",
  "U15",
  "U17",
  "U20 Red",
  "U20 Blue",
  "U20",
  "Mista",
  "Master",
  "Femminile",
]

const isScheduleBlock = (block: string) => {
  const lines = block.split("\n").map((line) => line.trim()).filter(Boolean)

  return lines.length > 0 && lines.every((line) => scheduleTeamNames.some((team) => line.startsWith(`${team}:`)))
}

const september2026DatesByDay: Record<string, number[]> = {
  "Lunedì": [7, 14, 21, 28],
  "Martedì": [1, 8, 15, 22, 29],
  "Mercoledì": [2, 9, 16, 23, 30],
  "Giovedì": [3, 10, 17, 24],
  "Venerdì": [4, 11, 18, 25],
}

const venueDetails: Record<string, { label: string; address: string; mapsQuery: string }> = {
  "Campo Borgonuovo": {
    label: "Campo Borgonuovo",
    address: "Via Cartiera 74/88, 40037 Borgonuovo BO",
    mapsQuery: "Campo Borgonuovo Via Cartiera 74/88 40037 Borgonuovo BO",
  },
  "Campo sportivo Anzola": {
    label: "Campo sportivo Anzola",
    address: "Via Lunga 29, 40011 Anzola dell'Emilia BO",
    mapsQuery: "Campo sportivo Anzola Via Lunga 29 40011 Anzola dell'Emilia BO",
  },
  "Stadio Nobile": {
    label: "Stadio Nobile",
    address: "Via dello Sport, 40033 Casalecchio di Reno BO",
    mapsQuery: "Stadio Nobile Via dello Sport 40033 Casalecchio di Reno BO",
  },
}

const teamStyles: Record<string, { label: string; chip: string; border: string; text: string; dot: string; panel: string }> = {
  U15: {
    label: "U15",
    chip: "bg-[#F59E0B]/18 text-[#FDBA3B] border-[#F59E0B]/35",
    border: "border-[#F59E0B]/45",
    text: "text-[#FDBA3B]",
    dot: "bg-[#F59E0B]",
    panel: "bg-[#F59E0B]/10",
  },
  U17: {
    label: "U17",
    chip: "bg-[#20D85A]/16 text-[#67F08F] border-[#20D85A]/35",
    border: "border-[#20D85A]/45",
    text: "text-[#67F08F]",
    dot: "bg-[#20D85A]",
    panel: "bg-[#20D85A]/10",
  },
  U20: {
    label: "U20",
    chip: "bg-brand-red/18 text-[#FF7584] border-brand-red/45",
    border: "border-brand-red/55",
    text: "text-[#FF7584]",
    dot: "bg-brand-red",
    panel: "bg-brand-red/10",
  },
  Master: {
    label: "Master",
    chip: "bg-brand-blue/16 text-brand-blue border-brand-blue/40",
    border: "border-brand-blue/45",
    text: "text-brand-blue",
    dot: "bg-brand-blue",
    panel: "bg-brand-blue/10",
  },
}

const getVenueKey = (session: string) =>
  Object.keys(venueDetails).find((venue) => session.includes(venue))

const parseScheduleBlock = (block: string) =>
  block.split("\n").map((line) => {
    const [teamName, scheduleText = ""] = line.split(":")
    const sessions = scheduleText.split(";").map((session) => {
      const parts = session.trim().split(" - ")
      const day = parts[0] ?? ""
      const time = parts.at(-1) ?? ""
      const venue = parts.slice(1, -1).join(" - ")
      const venueKey = getVenueKey(venue) ?? venue

      return {
        day,
        time,
        venue,
        venueKey,
        dates: september2026DatesByDay[day] ?? [],
      }
    }).filter((session) => session.day && session.time)

    return {
      teamName: teamName.trim(),
      sessions,
    }
  })

type TrainingEvent = {
  date: number
  team: string
  day: string
  time: string
  venueKey: string
}

const OpenDaySchedule = ({ block }: { block: string }) => {
  const teams = parseScheduleBlock(block)
  const events = teams.flatMap((team) =>
    team.sessions.flatMap((session) =>
      session.dates.map((date) => ({
        date,
        team: team.teamName,
        day: session.day,
        time: session.time,
        venueKey: session.venueKey,
      }))
    )
  )
  const calendarCells = Array.from({ length: 35 }, (_, index) => {
    const date = index >= 1 && index <= 30 ? index : null
    const dayEvents = date ? events.filter((event) => event.date === date) : []

    return { date, dayEvents }
  })
  const mobileWeeks = [
    { label: "1-6 settembre", dates: [1, 2, 3, 4, 5, 6] },
    { label: "7-13 settembre", dates: [7, 8, 9, 10, 11, 12, 13] },
    { label: "14-20 settembre", dates: [14, 15, 16, 17, 18, 19, 20] },
    { label: "21-27 settembre", dates: [21, 22, 23, 24, 25, 26, 27] },
    { label: "28-30 settembre", dates: [28, 29, 30] },
  ]

  const mapsHref = (venueKey: string) => {
    const venue = venueDetails[venueKey]

    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue?.mapsQuery ?? venueKey)}`
  }

  const eventLink = (event: TrainingEvent, compact = false) => {
    const style = teamStyles[event.team] ?? teamStyles.U15
    const venue = venueDetails[event.venueKey]

    return (
      <a
        key={`${event.date}-${event.team}-${event.time}-${event.venueKey}`}
        href={mapsHref(event.venueKey)}
        target="_blank"
        rel="noopener noreferrer"
        className={`block w-full rounded-sm border px-2 py-1 text-left leading-tight transition-expo hover:bg-white/[0.08] active:translate-y-px ${style.chip} ${compact ? "text-xs" : "text-xs"}`}
      >
        <span className="flex items-center gap-1.5 font-semibold text-white">
          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
          {event.team}
        </span>
        <span className="block text-current opacity-90">{event.time}</span>
        {compact && venue && (
          <span className="mt-1 flex items-start gap-1.5 text-xs leading-snug text-slate-200/90">
            <MapPin className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
            {venue.label}
          </span>
        )}
      </a>
    )
  }

  return (
    <div className="space-y-14">
      <div>
        <h3 className="font-display text-4xl uppercase italic leading-none text-white">
          Calendario Open Day
        </h3>
        <p className="mt-2 text-sm text-white/70">Settembre 2026. Tocca un allenamento per aprire la mappa.</p>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {Object.values(teamStyles).map((style) => (
            <li key={style.label} className="flex items-center gap-2 text-sm font-semibold text-white/85">
              <span className={`h-2 w-2 rounded-full ${style.dot}`} aria-hidden />
              {style.label}
            </li>
          ))}
        </ul>

        <div className="mt-6 hidden grid-cols-7 gap-px overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.08] md:grid">
          {["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"].map((day) => (
            <div key={day} className="bg-[#11172c] px-2 py-2 text-center text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
              {day}
            </div>
          ))}

          {calendarCells.map(({ date, dayEvents }, index) => (
            <div key={`${date ?? "empty"}-${index}`} className="min-h-28 bg-[#192039] p-2">
              {date && (
                <>
                  <span className="mb-2 block font-display text-2xl italic leading-none text-white">{date}</span>
                  <div className="space-y-1">
                    {dayEvents.slice(0, 3).map((event) => eventLink(event))}
                    {dayEvents.length > 3 && (
                      <p className="px-1 text-xs font-semibold uppercase tracking-[0.08em] text-brand-blue">
                        +{dayEvents.length - 3} altri
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-8 md:hidden">
          {mobileWeeks.map((week) => {
            const weekEvents = events
              .filter((event) => week.dates.includes(event.date))
              .sort((a, b) => a.date - b.date || a.time.localeCompare(b.time))
            const groupedDays = week.dates
              .map((date) => ({ date, events: weekEvents.filter((event) => event.date === date) }))
              .filter((day) => day.events.length > 0)

            return (
              <section key={week.label}>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">{week.label}</h4>
                <div className="mt-2 divide-y divide-white/10 border-t border-white/10">
                  {groupedDays.map(({ date, events: dayEvents }) => (
                    <div key={`${week.label}-${date}`} className="grid grid-cols-[3rem_1fr] gap-3 py-3">
                      <div className="text-center">
                        <span className="block font-display text-3xl italic leading-none text-white">{date}</span>
                        <span className="block text-xs uppercase tracking-[0.08em] text-white/70">
                          {dayEvents[0]?.day.slice(0, 3)}
                        </span>
                      </div>
                      <div className="space-y-2">{dayEvents.map((event) => eventLink(event, true))}</div>
                    </div>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </div>

      <div>
        <h3 className="font-display text-4xl uppercase italic leading-none text-white">
          Allenamenti per squadra
        </h3>
        <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {teams.map((team) => (
            <div key={team.teamName} className="border-t border-white/15 pt-4">
              <h4 className={`font-display text-3xl uppercase italic leading-none ${teamStyles[team.teamName]?.text ?? "text-brand-blue"}`}>
                {team.teamName}
              </h4>
              <ul className="mt-3 divide-y divide-white/10">
                {team.sessions.map((session) => (
                  <li key={`${team.teamName}-${session.day}-${session.time}-${session.venueKey}`}>
                    <a
                      href={mapsHref(session.venueKey)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-11 items-center justify-between gap-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/70"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold uppercase tracking-[0.08em] text-white">
                          {session.day} · {session.time}
                        </span>
                        <span className="mt-0.5 block text-sm text-white/70">{session.venue}</span>
                      </span>
                      <Navigation className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const renderArticleTitle = (title: string) =>
  title.split(/(ONE TRIBE)/gi).map((part, index) =>
    part.toLowerCase() === "one tribe" ? (
      <span key={`${part}-${index}`} className="text-brand-coral">
        {part}
      </span>
    ) : (
      part
    )
  )

const linkClass =
  "inline-flex min-h-11 items-center text-brand-blue underline decoration-brand-blue/40 underline-offset-4 transition-colors hover:text-white"

const ArticleBody = ({ content }: { content: string }) => {
  const blocks = content.split(/\n{2,}/).map((block) => block.trim()).filter(Boolean)

  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.startsWith("Instagram:")) {
          return (
            <a
              key={block}
              href={block.replace("Instagram:", "").trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-sm bg-brand-red px-5 font-display text-lg italic uppercase tracking-wide text-white transition-colors hover:bg-[#B23347]"
            >
              Vedi il post su Instagram
            </a>
          )
        }

        if (isScheduleBlock(block)) {
          return (
            <div key={block} className="py-4">
              <OpenDaySchedule block={block} />
            </div>
          )
        }

        if (block.includes("Marco Dellavedova") && block.includes("Direttore tecnico")) {
          const [nameRole, email, phone] = block.split("\n").map((line) => line.trim())

          return (
            <div key={block} className="max-w-3xl border-t border-white/15 pt-4">
              <p className="font-display text-2xl uppercase italic leading-none text-white">{nameRole}</p>
              <div className="mt-2 flex flex-col">
                {email && (
                  <a href={`mailto:${email}`} className={linkClass}>
                    {email}
                  </a>
                )}
                {phone && (
                  <a href={`tel:${phone.replace(/\s+/g, "")}`} className={linkClass}>
                    {phone}
                  </a>
                )}
              </div>
            </div>
          )
        }

        if (/^Under\s+\d+\s+-/.test(block) || editorialSectionTitles.has(block)) {
          const [sectionTitle, ...rest] = block.split("\n")
          const media = sectionMedia[sectionTitle]

          return (
            <section key={sectionTitle} className="max-w-3xl space-y-5 pt-8">
              <h2 className="font-display text-3xl uppercase italic leading-none text-white md:text-4xl">
                {sectionTitle}
              </h2>
              {media && (
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#11172c] sm:aspect-[16/11]">
                  <Image
                    src={thumb(media.src)}
                    alt={media.alt}
                    fill
                    sizes="(min-width: 1024px) 768px, calc(100vw - 32px)"
                    className="object-cover"
                  />
                </div>
              )}
              {rest.length > 0 && (
                <p className="text-base leading-8 text-white/80 md:text-lg">{highlightNarrative(rest.join("\n"))}</p>
              )}
            </section>
          )
        }

        if (index === 0) {
          return (
            <p key={block} className="max-w-3xl text-xl font-medium leading-relaxed text-white md:text-2xl">
              {highlightNarrative(block)}
            </p>
          )
        }

        return (
          <p key={block} className="max-w-3xl text-base leading-8 text-white/80 md:text-lg">
            {highlightNarrative(block)}
          </p>
        )
      })}
    </div>
  )
}

export default function BlogPostDetail() {
  const params = useParams()
  const id = params?.id as string

  const articles = defaultArticles
  const article = articles.find((art) => art.id === id) ?? null
  const [copied, setCopied] = useState<boolean>(false)
  const [shareUrl, setShareUrl] = useState<string>("")

  useEffect(() => {
    setShareUrl(window.location.href)
  }, [id])

  if (!article) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-brand-navy font-sans text-foreground">
        <Navbar01 />
        <main className="mx-auto max-w-7xl space-y-6 px-4 py-32 text-center">
          <h1 className="font-display text-5xl uppercase italic text-white">
            Articolo <span className="text-brand-coral">non trovato</span>
          </h1>
          <p className="mx-auto max-w-md text-white/75">
            La notizia cercata potrebbe essere stata rimossa o l&apos;indirizzo non è corretto.
          </p>
          <Link
            href="/news"
            className="inline-flex h-11 items-center gap-2 rounded-sm bg-brand-red px-5 font-display text-lg italic uppercase tracking-wide text-white transition-colors hover:bg-[#B23347]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Torna alle news
          </Link>
        </main>
        <SiteFooter />
      </div>
    )
  }

  // articles are sorted newest first
  const currentIndex = articles.findIndex((art) => art.id === article.id)
  const nextArticle = currentIndex > 0 ? articles[currentIndex - 1] : null
  const prevArticle = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null

  const handleCopyLink = () => {
    if (navigator.clipboard && shareUrl) {
      navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const shareText = `Leggi l'articolo: "${article.title}" su One Tribe Ultimate`
  const shareLinks = [
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}` },
    { label: "WhatsApp", href: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + " " + shareUrl)}` },
  ]
  const metaLabel = "text-xs font-semibold uppercase tracking-[0.14em] text-white/60"

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-brand-navy font-sans text-foreground">
      <Navbar01 />

      <main>
        <PageHeader
          compact
          eyebrow={article.category}
          eyebrowClassName="text-brand-blue"
          title={renderArticleTitle(article.title)}
          image={article.image}
          imageAlt=""
        />

        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 md:px-8 md:py-20 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-20">
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <dl className="space-y-4">
              <div>
                <dt className={metaLabel}>Data</dt>
                <dd className="mt-1 text-white">{article.date}</dd>
              </div>
              <div>
                <dt className={metaLabel}>Autore</dt>
                <dd className="mt-1 text-white">{article.author}</dd>
              </div>
              {article.tags && article.tags.length > 0 && (
                <div>
                  <dt className={metaLabel}>Temi</dt>
                  <dd className="mt-1 text-white/85">{article.tags.join(", ")}</dd>
                </div>
              )}
            </dl>

            <div>
              <p className={metaLabel}>Condividi</p>
              <ul className="mt-1 flex flex-wrap gap-x-5 lg:flex-col">
                {shareLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={handleCopyLink} className={`${linkClass} cursor-pointer`}>
                    {copied ? "Link copiato" : "Copia link"}
                  </button>
                </li>
              </ul>
            </div>
          </aside>

          <article>
            <ArticleBody content={article.content} />
          </article>
        </div>

        {(prevArticle || nextArticle) && (
          <nav aria-label="Altre notizie" className="mx-auto max-w-7xl px-4 pb-20 md:px-8 md:pb-28">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { article: prevArticle, label: "Notizia precedente" },
                { article: nextArticle, label: "Notizia successiva" },
              ].map(({ article: other, label }) =>
                other ? (
                  <Link
                    key={label}
                    href={`/news/${other.id}`}
                    className="card-fill group flex flex-col rounded-sm border border-white/[0.08] bg-[#151C34] p-6 no-underline transition-colors duration-200 hover:border-brand-blue/40"
                  >
                    <span className={metaLabel}>{label}</span>
                    <span className="mb-5 mt-3 block font-display text-2xl uppercase italic leading-tight text-white transition-colors duration-300 line-clamp-2 group-hover:text-brand-blue md:text-3xl">
                      {other.title}
                    </span>
                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      <span>{other.date}</span>
                      <span>{other.author.split(" ")[0]}</span>
                    </div>
                  </Link>
                ) : (
                  <div key={label} className="hidden sm:block" />
                )
              )}
            </div>
          </nav>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
