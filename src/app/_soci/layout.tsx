import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Soci",
  description: "Divise e dischi One Tribe riservati ai soci tesserati.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
