import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Camp estivi",
  description: "Il Summer Camp di One Tribe: Ultimate Frisbee e sport per ragazzi dagli 8 ai 16 anni, a Bologna.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
