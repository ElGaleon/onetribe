import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Il Club",
  description: "Storia, valori e consiglio direttivo di One Tribe Bologna, società BUG ASD.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
