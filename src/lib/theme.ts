// Unica fonte dei token del brand One Tribe: navy #202847, azzurro #8DB3E5, rosso #A2293B.
export const theme = {
  colors: {
    background: "#202847",
    foreground: "#F6F7FB",
    card: "#273153",
    "card-foreground": "#F6F7FB",
    popover: "#202847",
    "popover-foreground": "#F6F7FB",
    primary: "#A2293B",
    "primary-foreground": "#FFFFFF",
    secondary: "#8DB3E5",
    "secondary-foreground": "#141A30",
    muted: "#364266",
    "muted-foreground": "#BAC5DD",
    accent: "#8DB3E5",
    "accent-foreground": "#141A30",
    destructive: "#EF4444",
    "destructive-foreground": "#FFFFFF",
    border: "#3A4569",
    input: "#3A4569",
    ring: "#8DB3E5",
    "chart-1": "#8DB3E5",
    "chart-2": "#A2293B",
    "chart-3": "#364266",
    "chart-4": "#BAC5DD",
    "chart-5": "#FFFFFF",
    sidebar: "#192039",
    "sidebar-foreground": "#F6F7FB",
    "sidebar-primary": "#A2293B",
    "sidebar-primary-foreground": "#FFFFFF",
    "sidebar-accent": "#273153",
    "sidebar-accent-foreground": "#8DB3E5",
    "sidebar-border": "#3A4569",
    "sidebar-ring": "#8DB3E5",
  },
  // Variabili CSS create da next/font in layout.tsx
  fonts: {
    display: "var(--font-anton)", // Anton: titoli
    body: "var(--font-roboto)", // Roboto: testo
  },
  radius: "0.375rem",
} as const;

export type Theme = typeof theme;
