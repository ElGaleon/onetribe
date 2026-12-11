import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Risultati e palmarès",
  description: "I risultati e i titoli delle squadre di One Tribe Bologna.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
