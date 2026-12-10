"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "motion/react"

// Vale per la sessione del browser: la tendina parte solo sulle navigazioni interne, non al primo caricamento.
let hasNavigated = false

const panels = [
  { color: "bg-brand-blue", delay: 0.1 },
  { color: "bg-brand-red", delay: 0 },
]

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  const [play] = useState(() => hasNavigated && !reduce)
  const [done, setDone] = useState(false)

  useEffect(() => {
    hasNavigated = true
  }, [])

  return (
    <>
      {play && !done && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
          {panels.map(({ color, delay }, i) => (
            <motion.div
              key={color}
              className={`absolute inset-0 ${color}`}
              initial={{ y: "0%" }}
              animate={{ y: "-100%" }}
              transition={{ duration: 0.7, delay, ease: [0.76, 0, 0.24, 1] }}
              onAnimationComplete={i === panels.length - 1 ? () => setDone(true) : undefined}
            />
          ))}
        </div>
      )}
      {children}
    </>
  )
}
