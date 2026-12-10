import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ultimate",
  description: "Regole, storia e spirito dell'Ultimate Frisbee: lo sport autoarbitrato che One Tribe pratica a Bologna.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
