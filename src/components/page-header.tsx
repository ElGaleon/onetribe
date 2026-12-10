"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "motion/react"

interface PageHeaderProps {
  title: React.ReactNode
  compact?: boolean
  accent?: string
  eyebrow?: string
  description?: string
  image: string
  imageAlt?: string
  imagePosition?: string
  eyebrowClassName?: string
}

export function PageHeader({
  title,
  compact = false,
  accent,
  eyebrow,
  description,
  image,
  imageAlt = "",
  imagePosition = "center",
  eyebrowClassName = "text-white/80",
}: PageHeaderProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])

  return (
    <header ref={ref} className="relative flex min-h-[26rem] items-end overflow-hidden bg-[#11172C] md:min-h-[32rem]">
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y }}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: imagePosition }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c1124] via-[#0c1124]/70 to-[#0c1124]/30" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 md:px-8 md:pb-14">
        {eyebrow && (
          <p
            style={{ "--d": "0ms" } as React.CSSProperties}
            className={`hero-in mb-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] ${eyebrowClassName}`}
          >
            {eyebrow}
          </p>
        )}
        <h1
          style={{ "--d": "100ms" } as React.CSSProperties}
          className={`hero-title font-display uppercase italic text-white ${compact ? "max-w-5xl text-5xl leading-[0.95] md:text-7xl" : "text-6xl leading-[0.9] md:text-8xl lg:text-9xl"}`}
        >
          {title}
          {accent && <> <span className="text-brand-coral">{accent}</span></>}
        </h1>
        {description && (
          <p
            style={{ "--d": "300ms" } as React.CSSProperties}
            className="hero-in mt-4 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg"
          >
            {description}
          </p>
        )}
      </div>
    </header>
  )
}
