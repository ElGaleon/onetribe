import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Divise e dischi",
  description: "Le divise e i dischi ufficiali One Tribe, riservati ai tesserati.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
