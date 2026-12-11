export interface CalendarEvent {
  id: string
  title: string
  /** Data di inizio, formato AAAA-MM-GG */
  date: string
  /** Data di fine, se l'evento dura più giorni */
  endDate?: string
  place: string
  /** Slug della squadra (es. "open"); assente se riguarda tutto il club */
  team?: string
  /** Articolo o pagina con i dettagli */
  href?: string
}

// Nuovi tornei ed eventi: aggiungere qui, la pagina li ordina e separa passati e prossimi
export const events: CalendarEvent[] = [
  {
    id: "welcome-to-the-jungle-2026",
    title: "Welcome to the Jungle - School Edition",
    date: "2026-05-03",
    place: "Centro sportivo Anzola, Via Lunga 29, Anzola dell'Emilia (BO)",
    href: "/news/welcome-to-the-jungle-anzola",
  },
]
