import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy e Cookie",
  description: "Informativa privacy e cookie di BUG ASD per il sito One Tribe.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
