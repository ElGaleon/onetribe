export interface NavItem {
  href: string
  label: string
  /** Attiva solo sulla rotta esatta (utile quando altre voci stanno sotto lo stesso prefisso) */
  exact?: boolean
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

// Una voce entra qui solo quando la sua pagina esiste (Sostienici, Giovani... nelle prossime fasi)
export const navGroups: NavGroup[] = [
  {
    label: "Il Club",
    items: [
      { href: "/club", label: "Chi siamo", exact: true },
      { href: "/club/risultati", label: "Risultati e palmarès" },
    ],
  },
  {
    label: "Gioca con noi",
    items: [
      { href: "/ultimate", label: "Cos'è l'Ultimate" },
      { href: "/squadre", label: "Squadre" },
    ],
  },
  {
    label: "Scuole e Giovani",
    items: [{ href: "/scuole", label: "Progetti per le scuole" }],
  },
  {
    label: "News ed Eventi",
    items: [
      { href: "/news", label: "Notizie" },
      { href: "/calendario", label: "Calendario" },
      { href: "/galleria", label: "Galleria" },
    ],
  },
]

export const ctaLink: NavItem = { href: "/prova", label: "Prova gratis" }
export const contactLink: NavItem = { href: "/contatti", label: "Contatti" }

export function isItemActive(pathname: string, { href, exact }: NavItem) {
  const path = pathname.replace(/\/$/, "") || "/"
  return path === href || (!exact && path.startsWith(href + "/"))
}
