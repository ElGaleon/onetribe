import Link from "next/link"
import { FileText, Mail, MapPin } from "lucide-react"

import OneTribeLogo from "@/app/svg/one-tribe-logo"

import { contactLink, ctaLink, navGroups } from "@/components/nav-data"

// Un link per gruppo (alla sua prima pagina): le sottovoci sono nel menu
const sections = [...navGroups.map((group) => ({ href: group.items[0].href, label: group.label })), ctaLink, contactLink]

const headingClass =
  "font-display text-xl uppercase italic tracking-wide text-white"
const linkClass = "inline-flex min-h-11 items-center duration-200 hover:text-brand-blue md:min-h-0 md:py-1"

export function SiteFooter() {
  return (
    <footer className="hex-surface relative border-t border-white/5 bg-[#192039] px-4 pb-8 pt-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-5 md:col-span-4">
            <OneTribeLogo className="h-16 w-16" />
            <p className="max-w-xs font-sans text-sm leading-relaxed text-muted-foreground">
              One Tribe Bologna Ultimate Frisbee: squadre, corsi e una comunità sportiva.
            </p>
          </div>

          <nav aria-label="Sezioni del sito" className="space-y-4 md:col-span-2">
            <h2 className={headingClass}>Sito</h2>
            <ul className="space-y-0 font-sans md:space-y-2 text-sm text-muted-foreground">
              {sections.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 md:col-span-3">
            <h2 className={headingClass}>BUG ASD</h2>
            <address className="space-y-3 font-sans text-sm not-italic text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                Via Rumpianesi n. 77, 40011 Anzola dell&apos;Emilia (BO)
              </p>
              <p className="flex items-start gap-2">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                CF / P.IVA 04140151202
              </p>
              <p className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                <a href="mailto:info@onetribebologna.it" className={linkClass}>info@onetribebologna.it</a>
              </p>
              <p className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                <span>PEC: <a href="mailto:bug.asd@pec.it" className={linkClass}>bug.asd@pec.it</a></span>
              </p>
            </address>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h2 className={headingClass}>Informative</h2>
            <ul className="space-y-0 font-sans md:space-y-2 text-sm text-muted-foreground">
              <li><Link href="/privacy-policy" className={linkClass}>Privacy &amp; Cookie Policy</Link></li>
              <li><Link href="/safeguarding-policy" className={linkClass}>Safeguarding</Link></li>
              <li>
                <a href="https://app.golee.it" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Area soci (Golee)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/5 pt-6 font-sans text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} BUG ASD. Tutti i diritti riservati.</p>
          <p>Associazione Sportiva Dilettantistica affiliata alla FIFD.</p>
        </div>
      </div>
    </footer>
  )
}
