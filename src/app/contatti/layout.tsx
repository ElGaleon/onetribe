import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contatti",
  description: "Segreteria, recapiti e modulo di contatto di One Tribe Bologna.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
