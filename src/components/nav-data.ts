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

// Una voce entra qui solo quando la sua pagina esiste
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
    items: [
      { href: "/scuole", label: "Progetti per le scuole" },
      { href: "/giovani", label: "Settore giovanile" },
      { href: "/camp", label: "Camp estivi" },
    ],
  },
  {
    label: "News ed Eventi",
    items: [
      { href: "/news", label: "Notizie" },
      { href: "/calendario", label: "Calendario" },
      { href: "/galleria", label: "Galleria" },
    ],
  },
  {
    label: "Sostienici",
    items: [
      { href: "/sostienici", label: "Sponsor e partner", exact: true },
      { href: "/sostienici#diventa-sponsor", label: "Diventa sponsor", exact: true },
      { href: "/sostienici/materiale", label: "Divise e dischi" },
      { href: "/sostienici#donazioni", label: "5×1000 e donazioni", exact: true },
    ],
  },
]

export const ctaLink: NavItem = { href: "/prova", label: "Vieni a provare" }
export const contactLink: NavItem = { href: "/contatti", label: "Contatti" }

export function isItemActive(pathname: string, { href, exact }: NavItem) {
  const path = pathname.replace(/\/$/, "") || "/"
  const target = href.split("#")[0]
  return path === target || (!exact && path.startsWith(target + "/"))
}
