import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Scuole",
  description: "Progetti di Ultimate Frisbee nelle scuole di Bologna e dintorni: laboratori, tornei interscolastici e come attivarli.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
