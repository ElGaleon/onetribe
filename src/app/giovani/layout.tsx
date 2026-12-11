import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Settore giovanile",
  description: "Il percorso giovanile di One Tribe: dalle scuole alle squadre U15, U17 e U20, fino alla prima squadra.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
