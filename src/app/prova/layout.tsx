import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Vieni a provare",
  description: "Prova l'Ultimate con One Tribe Bologna: scegli la squadra e ti diciamo quando sono gli allenamenti.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
