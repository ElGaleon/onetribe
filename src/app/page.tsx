"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Pause, Play } from "lucide-react"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { SiteFooter } from "@/components/site-footer"
import OneTribeLogo from "@/app/svg/one-tribe-logo"
import OneTribeText from "@/app/svg/one-tribe-text"
import { CountUp } from "@/components/count-up"
import { ctaLink } from "@/components/nav-data"
import { sponsors } from "@/app/sostienici/sponsors-data"
import { defaultArticles } from "./news/articles-data"
import { thumb } from "@/lib/utils"

const heroReels = [
  { id: 1, videoSrc: "/videos/hero-reel-h264.mp4" },
  { id: 2, videoSrc: "/videos/reel-2-h264.mp4" },
  { id: 3, videoSrc: "/videos/reel-3-h264.mp4" },
  { id: 4, videoSrc: "/videos/reel-4-h264.mp4" },
  { id: 5, videoSrc: "/videos/reel-5.mp4" },
  { id: 6, videoSrc: "/videos/reel-6-h264.mp4" },
  { id: 7, videoSrc: "/videos/reel-7-h264.mp4" },
  { id: 8, videoSrc: "/videos/reel-8-h264.mp4" },
  { id: 9, videoSrc: "/videos/reel-9-h264.mp4" },
  { id: 10, videoSrc: "/videos/reel-10-h264.mp4" },
  { id: 11, videoSrc: "/videos/reel-11-h264.mp4" }
]

const HeroVideoBackdrop = () => {
  const prefersReducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const transitionStartedRef = useRef(false)
  const activeReelIdRef = useRef(heroReels[activeIndex].id)
  const activeReel = heroReels[activeIndex]
  const containerRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const isPaused = paused || !!prefersReducedMotion

  useEffect(() => {
    containerRef.current?.querySelectorAll("video").forEach((video) => {
      if (isPaused) video.pause()
      else video.play().catch(() => {})
    })
  }, [isPaused, activeIndex])

  useEffect(() => {
    transitionStartedRef.current = false
    activeReelIdRef.current = activeReel.id
  }, [activeReel.id])

  const playNextReel = (reelId: number) => {
    if (reelId !== activeReelIdRef.current || transitionStartedRef.current) return

    transitionStartedRef.current = true
    setActiveIndex((current) => {
      if (heroReels.length <= 1) return current

      let next = Math.floor(Math.random() * heroReels.length)
      while (next === current) {
        next = Math.floor(Math.random() * heroReels.length)
      }
      return next
    })
  }

  const handleVideoTimeUpdate = (event: React.SyntheticEvent<HTMLVideoElement>, reelId: number) => {
    const video = event.currentTarget
    if (!Number.isFinite(video.duration) || video.duration <= 0) return

    const shouldCrossfade = video.duration - video.currentTime <= 1.35
    if (!shouldCrossfade) return

    playNextReel(reelId)
  }

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#11172C]">
      <AnimatePresence initial={false}>
        <motion.div
          key={activeReel.id}
          className="absolute inset-0"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.video
            autoPlay
            muted
            playsInline
            preload="metadata"
            poster={activeReel.id === 1 ? "/videos/hero-poster.webp" : undefined}
            onTimeUpdate={(event) => handleVideoTimeUpdate(event, activeReel.id)}
            onEnded={() => playNextReel(activeReel.id)}
            className="absolute inset-0 h-full w-full object-cover"
            initial={prefersReducedMotion ? false : { scale: 1.018 }}
            animate={{ scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 1.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <source src={activeReel.videoSrc} type="video/mp4" />
          </motion.video>
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-[#071126]/58 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,17,38,0.44),rgba(7,17,38,0.22)_42%,rgba(7,17,38,0.58))]" />
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={isPaused ? "Riproduci video" : "Metti in pausa il video"}
        className="absolute bottom-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-sm border border-white/25 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80 md:bottom-6 md:right-6"
      >
        {isPaused ? <Play className="h-5 w-5" aria-hidden /> : <Pause className="h-5 w-5" aria-hidden />}
      </button>
    </div>
  )
}

export default function Home() {
  const articles = defaultArticles

  return (
    <div className="min-h-screen bg-brand-navy text-foreground font-sans overflow-x-hidden selection:bg-brand-red selection:text-white">
      <Navbar01 />

      <main>

      <section className="relative w-full min-h-[100dvh] overflow-hidden flex flex-col justify-center items-center px-4 bg-brand-navy z-10">
        <HeroVideoBackdrop />

        <div className="relative z-10 flex flex-col items-center justify-center px-4 pt-16 text-center">
            <div className="flex w-full flex-col items-center justify-center">
              <h1 className="sr-only">One Tribe Bologna Ultimate Frisbee</h1>
              <OneTribeLogo style={{ "--d": "0ms" } as React.CSSProperties} className="hero-in hero-center-fist mb-6 h-auto w-28 sm:w-36 md:w-44" />
              <div
                style={{ "--d": "150ms" } as React.CSSProperties}
                className="hero-in h-auto w-[300px] max-w-[92vw] select-none pointer-events-none sm:w-[520px] md:w-[720px]"
              >
                <OneTribeText className="hero-center-text w-full h-auto text-white fill-white" />
              </div>
            </div>

            <div className="mt-7 w-[300px] max-w-[92vw] text-center sm:w-[520px] md:w-[720px]">
              <p style={{ "--d": "350ms" } as React.CSSProperties} className="hero-title font-display text-3xl uppercase italic leading-[1.08] text-white sm:text-4xl md:text-5xl">
                <span className="fill-word">Libertà.</span> <span className="fill-word">Lealtà.</span> <span className="fill-word">Inclusione.</span>
              </p>
              <p style={{ "--d": "550ms" } as React.CSSProperties} className="hero-in mx-auto mt-3 max-w-2xl font-sans text-sm font-medium leading-relaxed text-[#E3E8F4] md:text-base">
                Ultimate Frisbee a Bologna. Oltre 200 atleti, dalle scuole alla prima squadra.
              </p>
            </div>

        </div>

        <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center px-4">
          <Link
            href={ctaLink.href}
            style={{ "--d": "750ms" } as React.CSSProperties}
            className="hero-in rounded-sm bg-brand-red px-10 py-4 font-display text-2xl italic uppercase tracking-wide text-white shadow-lg shadow-black/40 transition-colors duration-200 hover:bg-[#B23347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
          >
            {ctaLink.label}
          </Link>
        </div>
      </section>

      <section id="progetto" className="hex-surface relative py-28 px-4 md:px-8 bg-brand-navy overflow-hidden border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-6xl md:text-8xl uppercase italic tracking-tighter text-white leading-none">
              IL PROGETTO<br/>
              <span className="text-brand-blue">ONE TRIBE</span>
            </h2>
            <div className="w-20 h-1.5 bg-brand-red mt-6" />
          </div>

          <div className="lg:col-span-7 space-y-6 text-muted-foreground font-sans text-base md:text-lg leading-relaxed">
            <p>
              One Tribe nasce dalla volontà di costruire un luogo in cui vivere lo sport in tutte le sue forme: dalla prima esperienza con un disco alla competizione, dalla scuola alla prima squadra.
            </p>
            <p className="text-white">
              Un percorso fatto di allenamenti, persone, viaggi, sfide ed esperienze, nel quale ogni atleta possa trovare il proprio spazio, crescere e scoprire fin dove può arrivare.
            </p>
          </div>

        </div>
      </section>

      {articles.length > 0 && (
        <section id="news" className="hex-surface relative py-20 px-4 md:px-8 bg-[#1B223D] border-y border-white/[0.08]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-4 border-b border-white/10 pb-5 mb-9 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-display text-5xl md:text-6xl text-white tracking-tight uppercase italic leading-none">
                Ultime <span className="text-brand-blue">notizie</span>
              </h2>
              <Link 
                href="/news" 
                className="font-sans text-xs font-semibold text-white/[0.78] hover:text-white transition-colors duration-200 inline-flex min-h-11 items-center border-b border-white/30 hover:border-brand-blue w-max uppercase tracking-[0.14em]"
              >
                Tutte le notizie
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {articles.slice(0, 3).map((article) => (
                <Link
                  key={article.id}
                  href={`/news/${article.id}`}
                  className="card-fill group block overflow-hidden rounded-sm border border-white/[0.08] bg-[#151C34] no-underline transition-colors duration-200 hover:border-brand-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#202847]">
                    <Image
                      src={thumb(article.image)}
                      alt={article.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
                      {article.category}
                    </span>
                    <h3 className="mt-2 line-clamp-3 font-display text-3xl uppercase italic leading-none tracking-tight text-white group-hover:underline">
                      {article.title}
                    </h3>
                    <p className="mt-5 border-t border-white/[0.08] pt-4 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {article.date}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Club History */}
      <section id="storia" className="hex-surface relative py-28 px-4 md:px-8 bg-brand-navy overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-5xl md:text-7xl uppercase italic tracking-tighter text-white leading-none mt-2">
                STORIA DI<br/><span className="text-brand-blue">ONE TRIBE</span>
              </h2>
              <div className="w-16 h-1 bg-brand-blue mt-4" />
            </div>

            <div className="lg:col-span-7 space-y-6 text-muted-foreground font-sans text-base md:text-lg leading-relaxed">
              <p>
                A settembre 2009 Piero Pisano, Sergio Albertazzi e Silvia Bargellini fondarono gli Alligators, un gruppo di ragazzi e ragazze delle superiori con la passione per un disco di plastica.
              </p>
              <p>
                Allora, a vestire la maglia della squadra erano poco più di 10 atleti. Nel tempo, i numeri ed il livello di gioco sono cresciuti esponenzialmente, portando la squadra Alligators ad una riorganizzazione e alla decisione di costituire una nuova associazione sportiva dilettantistica.
              </p>
              <p className="text-white font-medium">
                Così nel luglio 2023 nasce la squadra One Tribe, che con i suoi oltre <CountUp to={200} /> atleti suddivisi tra squadre agonistiche e corsi di avviamento è la prima società in Italia e una delle maggiori in Europa.
              </p>
            </div>
          </div>

        </div>
      </section>

      <section id="sponsor" className="bg-brand-red px-4 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl uppercase italic leading-none text-brand-navy md:text-5xl">
              Sponsor
            </h2>
            <Link
              href="/sostienici"
              className="inline-flex min-h-11 w-max items-center border-b border-brand-navy/40 text-xs font-semibold uppercase tracking-[0.14em] text-brand-navy transition-colors hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy"
            >
              Sostienici
            </Link>
          </div>
          <div className="grid grid-cols-2 items-center gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-5">
            {sponsors.map((sponsor) => (
              <Image
                key={sponsor.name}
                src={sponsor.url}
                alt={sponsor.name}
                width={180}
                height={180}
                sizes="(min-width: 768px) 12rem, 50vw"
                className="mx-auto h-28 w-auto object-contain mix-blend-multiply grayscale contrast-150 transition duration-300 hover:mix-blend-normal hover:grayscale-0 hover:contrast-100"
              />
            ))}
          </div>
        </div>
      </section>

      </main>
      <SiteFooter />
    </div>
  )
}
