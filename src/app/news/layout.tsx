import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "News",
  description: "Campionati, attività didattiche, eventi e tornei di One Tribe Bologna.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
