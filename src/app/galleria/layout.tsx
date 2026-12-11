import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Galleria",
  description: "Foto e video di One Tribe Bologna: allenamenti, tornei e vita del club.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
