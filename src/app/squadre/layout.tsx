import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Squadre",
  description: "Le divisioni agonistiche e le squadre giovanili di One Tribe Bologna.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
