"use client"

import Link from "next/link"
import Image from "next/image"
import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { defaultArticles } from "./articles-data"
import { thumb } from "@/lib/utils"

export default function News() {
  const articles = defaultArticles

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden">
      
      <Navbar01 />

      <PageHeader
        title="News"
        accent="e storie"
        description="Campionati, scuole, eventi e tornei di One Tribe."
        image="/images/onetribe-2.jpg"
      />

      <main className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((art) => (
            <Link
              key={art.id}
              href={`/news/${art.id}`}
              className="card-fill group flex flex-col overflow-hidden rounded-sm border border-white/[0.08] bg-[#151C34] no-underline transition-colors duration-200 hover:border-brand-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-[#202847]">
                <Image
                  src={thumb(art.image)}
                  alt={art.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
                  {art.category}
                </span>
                <h3 className="mt-2 line-clamp-3 font-display text-3xl uppercase italic leading-none tracking-tight text-white transition-colors duration-300 group-hover:text-brand-blue">
                  {art.title}
                </h3>
                <p className="mt-4 mb-5 line-clamp-3 text-sm leading-relaxed text-white/70">{art.excerpt}</p>

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  <span>{art.date}</span>
                  <span>{art.author.split(" ")[0]}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <SiteFooter />

    </div>
  )
}
