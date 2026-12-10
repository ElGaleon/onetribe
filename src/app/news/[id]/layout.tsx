import type { Metadata } from "next"

import { defaultArticles } from "../articles-data"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const article = defaultArticles.find((art) => art.id === id)
  if (!article) return { title: "Articolo non trovato" }
  return { title: article.title, description: article.excerpt }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
