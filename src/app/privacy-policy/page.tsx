"use client"

import Link from "next/link"

import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01"
import { SiteFooter } from "@/components/site-footer"


const sections = [
  {
    title: "Titolare del trattamento",
    body: (
      <p>
        BUG ASD, Via Rumpianesi n. 77, 40011 Anzola dell&apos;Emilia (BO), CF / P.IVA 04140151202.
        Contatti: <a href="mailto:info@onetribebologna.it">info@onetribebologna.it</a>, PEC{" "}
        <a href="mailto:bug.asd@pec.it">bug.asd@pec.it</a>.
      </p>
    ),
  },
  {
    title: "Dati trattati e finalità",
    body: (
      <ul>
        <li>
          <strong>Navigazione:</strong> questo sito non richiede registrazione. Il server web può registrare dati
          tecnici (indirizzo IP, data e ora, pagina richiesta) per sicurezza e funzionamento. Base giuridica:
          legittimo interesse (art. 6.1.f GDPR).
        </li>
        <li>
          <strong>Richieste via e-mail o PEC:</strong> i dati che ci invii (nome, indirizzo, contenuto del
          messaggio) sono usati solo per risponderti. Base giuridica: richiesta dell&apos;interessato (art. 6.1.b).
        </li>
        <li>
          <strong>Tesseramento e iscrizione:</strong> avvengono sul portale Golee (app.golee.it), gestito da
          un fornitore terzo. I dati inseriti lì, compresi quelli di minori, certificati medici e consensi a immagini e
          video, sono trattati secondo le informative mostrate sul portale stesso.
        </li>
      </ul>
    ),
  },
  {
    title: "Cookie e archiviazione locale",
    body: (
      <>
        <p>
          Il sito non usa cookie di profilazione né strumenti di analisi o pubblicità di terze parti. I font sono
          serviti dal nostro stesso dominio. Il sito non salva alcun dato sul tuo dispositivo.
        </p>
        <p>
          Poiché sono usati solo strumenti tecnici, non è richiesto il consenso (art. 122 Codice Privacy) e non
          mostriamo un banner. Puoi cancellare questi dati in qualsiasi momento dalle impostazioni del browser.
          Se in futuro introdurremo strumenti diversi, aggiorneremo questa pagina e chiederemo il consenso prima
          di attivarli.
        </p>
      </>
    ),
  },
  {
    title: "Link a servizi esterni",
    body: (
      <p>
        Il sito rimanda a Golee, Google Maps, Facebook e Instagram. Cliccando su questi link lasci il sito e
        i dati sono trattati dai rispettivi gestori, secondo le loro informative.
      </p>
    ),
  },
  {
    title: "Conservazione e destinatari",
    body: (
      <p>
        I dati sono conservati per il tempo necessario alle finalità indicate e agli obblighi di legge
        (anche sportivi e fiscali). Non sono diffusi né venduti. Possono essere comunicati a federazioni sportive,
        enti di promozione e fornitori di servizi, che agiscono come responsabili del trattamento.
      </p>
    ),
  },
  {
    title: "I tuoi diritti",
    body: (
      <p>
        Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità e opposizione al trattamento
        (artt. 15-22 GDPR) scrivendo ai contatti del titolare. Hai inoltre diritto di proporre reclamo al Garante per la
        protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">garanteprivacy.it</a>).
      </p>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-brand-navy font-sans text-foreground">
      <Navbar01 />

      <main className="mx-auto max-w-3xl px-4 pb-20 pt-32 md:px-8 md:pt-40">
        <h1 className="font-display text-5xl uppercase italic leading-none text-white md:text-7xl">
          Privacy <span className="text-brand-blue">&amp; Cookie</span>
        </h1>
        <div className="mt-4 h-1 w-16 -skew-x-12 bg-brand-blue" />
        <p className="mt-6 text-sm text-muted-foreground">
          Informativa ai sensi degli artt. 13-14 del Regolamento UE 2016/679 (GDPR). Ultimo aggiornamento: 10 dicembre 2026.
        </p>

        <div className="mt-12 space-y-10">
          {sections.map(({ title, body }) => (
            <section key={title}>
              <h2 className="mb-3 font-display text-2xl uppercase italic tracking-wide text-white">{title}</h2>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground [&_a]:text-brand-blue [&_a]:underline hover:[&_a]:text-white [&_code]:rounded [&_code]:bg-white/5 [&_code]:px-1 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_li]:marker:text-brand-blue [&_strong]:text-white [&_ul]:space-y-2">
                {body}
              </div>
            </section>
          ))}
        </div>

        <Link href="/" className="mt-14 inline-block text-sm text-brand-blue underline hover:text-white">
          Torna alla home
        </Link>
      </main>

      <SiteFooter />
    </div>
  )
}
