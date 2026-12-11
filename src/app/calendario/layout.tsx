import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Calendario",
  description: "Allenamenti settimanali, tornei ed eventi di One Tribe Bologna.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
