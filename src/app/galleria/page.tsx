"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { Play, X } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { PageHeader } from "@/components/page-header"
import { SiteFooter } from "@/components/site-footer"
import { thumb } from "@/lib/utils"

const photos = Array.from({ length: 8 }, (_, i) => `/images/onetribe-${i + 1}.jpg`)

const videos = [
  "/videos/reel-2-h264.mp4",
  "/videos/reel-3-h264.mp4",
  "/videos/reel-4-h264.mp4",
  "/videos/reel-5.mp4",
  "/videos/reel-6-h264.mp4",
  "/videos/reel-7-h264.mp4",
  "/videos/reel-8-h264.mp4",
  "/videos/reel-9-h264.mp4",
  "/videos/reel-10-h264.mp4",
  "/videos/reel-11-h264.mp4",
]

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"

// I video pesano alcuni MB: si caricano solo al click
function VideoTile({ src, index }: { src: string; index: number }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="relative aspect-video overflow-hidden rounded-sm border border-white/[0.08] bg-[#11172C]">
      {playing ? (
        <video src={src} controls autoPlay playsInline className="h-full w-full object-cover" />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Guarda il video ${index + 1}`}
          className={`group flex h-full w-full cursor-pointer items-center justify-center ${focusRing}`}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-red text-white transition-transform duration-200 group-hover:scale-110">
            <Play className="h-7 w-7" aria-hidden />
          </span>
          <span className="absolute bottom-3 left-4 font-display text-xl uppercase italic tracking-wide text-white">
            Video {index + 1}
          </span>
        </button>
      )}
    </div>
  )
}

export default function GalleriaPage() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<string | null>(null)

  function open(src: string) {
    setActive(src)
    dialogRef.current?.showModal()
  }

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden relative">
      <Navbar01 />

      <PageHeader
        title="Galleria"
        description="Foto e video dal campo."
        image="/images/onetribe-8.jpg"
      />

      <main>
        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
            Foto
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {photos.map((src, i) => (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => open(src)}
                  aria-label={`Ingrandisci la foto ${i + 1}`}
                  className={`group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-sm border border-white/[0.08] bg-[#202847] ${focusRing}`}
                >
                  <Image
                    src={thumb(src)}
                    alt={`Foto One Tribe ${i + 1}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="hex-surface border-t border-white/[0.08] bg-[#192039] px-4 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-5xl uppercase italic leading-none tracking-tight text-white md:text-6xl">
              Video
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((src, i) => (
                <VideoTile key={src} src={src} index={i} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-auto max-h-[92dvh] max-w-[min(96vw,72rem)] overflow-visible bg-transparent p-0 backdrop:bg-black/85"
      >
        {active && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={active} alt="" className="max-h-[88dvh] w-auto max-w-full rounded-sm object-contain" />
        )}
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Chiudi"
          className={`absolute -top-12 right-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-white ${focusRing}`}
        >
          <X className="h-6 w-6" />
        </button>
      </dialog>

      <SiteFooter />
    </div>
  )
}
