# System Design - One Tribe Bologna

Sito vetrina in italiano di **One Tribe (Bologna Ultimate Frisbee)**, società BUG ASD. Questo documento descrive architettura, design system e convenzioni attuali.

---

## 1. Stack e build

| Area | Scelta |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Stile | Tailwind CSS v4 (`@theme inline` in `src/app/globals.css`), `tw-animate-css`, `clsx` + `tailwind-merge` (`cn` in `src/lib/utils.ts`) |
| Animazioni | `motion` (Framer Motion) per header, tendina di pagina, parallax; CSS keyframes per reveal; `lenis` per lo smooth scroll |
| Icone | `lucide-react` |
| Font | `next/font/google`: Anton e Roboto |
| Dev / build | `next dev --turbopack` / `next build --turbopack` |
| Deploy | **Static export** (`output: "export"`, `trailingSlash: true`, `images.unoptimized`) in `out/`. Niente server, API route o function. |

Conseguenze dell'export statico:
- Le pagine dinamiche usano `generateStaticParams` (`/news/[id]`, `/squadre/[team]`).
- Il form contatti non ha backend: apre un `mailto:` precompilato.
- I dati vivono in file TypeScript, non in database o CMS.

---

## 2. Struttura del repo

```
src/
  app/
    layout.tsx            root: font, metadata, viewport, ThemeProvider, SmoothScroll, ScrollReveal
    template.tsx          tendina di transizione tra pagine (vedi §5)
    globals.css           token Tailwind, animazioni, utility
    page.tsx              home
    squadre/              elenco + [team]/ dettaglio (teams-data.ts)
    ultimate/             cos'è l'Ultimate
    scuole/               progetto scuole
    news/                 elenco + [id]/ articolo (articles-data.ts)
    contatti/             form via mailto
    privacy-policy/       privacy e cookie
    safeguarding-policy/  safeguarding
    club/, prova/, calendario/, galleria/, giovani/, camp/, sostienici/ (+ materiale/)
    svg/                  logo e wordmark come componenti
  components/
    ui/shadcn-io/navbar-01/   navbar (fissa, menu mobile sotto 1060px)
    site-footer.tsx, page-header.tsx, count-up.tsx
    scroll-reveal.tsx, smooth-scroll.tsx, theme-provider.tsx
    form-styles.ts            classi condivise dei campi
  lib/theme.ts, lib/utils.ts
  utils/demo-images.tsx       immagini di ripiego
public/images/{news,players,sponsors,teams}, public/videos, public/svg
```

Ogni rotta ha un `layout.tsx` minimale che esporta solo i `metadata` (titolo con template `%s | One Tribe`).

---

## 3. Rotte

| Rotta | Contenuto |
|---|---|
| `/` | Hero con reel video, progetto, news in evidenza, storia (contatori), sponsor |
| `/club` | Chi siamo (storia), valori, consiglio direttivo |
| `/club/risultati` | Risultati e palmarès, ricavati da `palmares` in `teams-data.ts` |
| `/calendario` | Prossimi eventi e passati da `calendario/events-data.ts`, allenamenti settimanali dalle squadre, filtro per squadra |
| `/galleria` | Foto (lightbox) e video (caricati al click) |
| `/giovani` | Settore giovanile: squadre U15/U17/U20 e percorso scuole → prime squadre |
| `/camp` | Summer Camp (settimane, prezzi, iscrizione via Golee) |
| `/sostienici`, `/sostienici/materiale` | Sponsor e partner, diventa sponsor, 5×1000 e donazioni; divise e dischi |
| `/prova` | Modulo "Vieni a provare" (squadra, nome, e-mail) via `mailto:` |
| `/squadre` | Griglia delle 7 squadre |
| `/squadre/[team]` | `open`, `women`, `mixed`, `master`, `u20`, `u17`, `u15`: sede, orari, staff, roster, palmarès |
| `/ultimate` | Presentazione dello sport, regole, storia, FAQ |
| `/scuole` | Attività nelle scuole |
| `/news`, `/news/[id]` | Articoli da `articles-data.ts` |
| `/contatti` | Recapiti e form `mailto:` |
| `/privacy-policy`, `/safeguarding-policy` | Pagine legali, linkate dal footer |

Il footer ripete le sezioni (un link per gruppo). `/sostienici` contiene sponsor (`sponsors-data.ts`, usato anche dalla home), diventa sponsor, 5×1000 e donazioni; `/sostienici/materiale` mostra divise e dischi. `/camp` è il Summer Camp, `/giovani` il percorso U15-U20.

Navbar: gruppi a tendina (Il Club, Gioca con noi, Scuole e Giovani, News ed Eventi: Notizie, Calendario, Galleria; Sostienici), Contatti a destra; il pulsante "Vieni a provare" sta solo nell'hero della home, in basso al centro. Voci e gruppi stanno in `src/components/nav-data.ts`, usato anche dal footer; una voce si aggiunge solo quando la sua pagina esiste. Su mobile i gruppi sono fisarmoniche (`<details>`). Il footer aggiunge i link legali.

---

## 4. Dati e contenuti

- **Squadre**: `src/app/squadre/teams-data.ts`. Record `teams` indicizzato per id, ordine in `teamOrder`, lookup con `getTeamBySlug`. Ogni squadra ha categoria, descrizione, sede, orari, staff, capitani, roster (nome + numero) e palmarès.
- **Foto**: `getAssetSlug` normalizza i nomi. Foto giocatore in `public/images/players/open/<slug>.jpg`, foto squadra in `public/images/teams/<slug>.jpg`. Se la foto squadra manca (controllo con `existsSync` a build time), si usa `exampleImages` da `utils/demo-images.tsx`.
- **News**: `src/app/news/articles-data.ts`, array di `Article` (id, titolo, data, autore, categoria, estratto, contenuto, immagine, tag).
- **Sponsor**: array inline in `page.tsx`, loghi in `public/images/sponsors`.
- **Video**: reel in `public/videos` (versioni `-h264` per compatibilità).

---

## 5. Design system

### 5.1 Colori

Unica fonte: `src/lib/theme.ts`. `ThemeProvider` li inietta come variabili CSS su `:root` (nessun flash in SSR); `globals.css` li mappa su Tailwind.

| Ruolo | Token | Hex |
|---|---|---|
| Sfondo / navy | `background`, `brand-navy` | `#202847` |
| Testo | `foreground` | `#F6F7FB` |
| Card | `card` | `#273153` |
| Azzurro (accento, link, focus ring) | `secondary`, `accent`, `brand-blue` | `#8DB3E5` |
| Rosso (CTA, sezione sponsor) | `primary`, `brand-red` | `#A2293B` |
| Rosso chiaro per testo/icone su navy | `brand-coral` | `#E5566B` |
| Muted / testo secondario | `muted`, `muted-foreground` | `#364266` / `#BAC5DD` |
| Bordo / input | `border`, `input` | `#3A4569` |

`brand-coral` esiste perché `#A2293B` su navy resta sotto 3:1 di contrasto. Per testo e icone sul navy usare coral, non red.

Tema solo scuro. Alcune superfici usano hex fissi (`#11172C`, `#151C34`, `#1B223D`, `#192039`) più scuri del navy, soprattutto per header, form e footer. Il `themeColor` del viewport in `layout.tsx` è `#0d1410` e non coincide con la palette: da allineare.

### 5.2 Tipografia

- **Display**: Anton (`font-display`, var `--font-anton`). Titoli h1/h2 in maiuscolo e corsivo (`uppercase italic`), interlinea stretta.
- **Corpo**: Roboto 300-900 (`font-sans`, var `--font-roboto`; anche `font-mono` punta a Roboto).
- Eyebrow e label: Roboto 12px, semibold, maiuscolo, tracking `0.14em`.

### 5.3 Componenti

- **PageHeader**: header di pagina con immagine a tutta larghezza, parallax allo scroll, gradiente scuro, eyebrow, titolo con accento coral, descrizione.
- **Navbar**: fissa, stato scrolled, voce attiva da `usePathname`, menu mobile.
- **Card**: bordo sottile bianco al 8-12%, sfondo navy scuro; hover con `.card-fill` (riempimento che sale dal basso).
- **Form**: `fieldClass` e `labelClass` in `form-styles.ts`; focus con anello `brand-blue`.
- **Bottoni**: primari su `brand-red`, secondari con bordo `brand-blue`.

### 5.4 Movimento

- Easing unico: `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`.
- **Hero** (`.hero-in`, `.hero-title`): entrata con ritardi scalati via `--d`.
- **ScrollReveal**: aggiunge dopo l'idratazione `.reveal-title` a ogni `main h2` e `.reveal-card` alle card di `main .grid`, con ritardo a scaglioni (`--i`). Senza JS la pagina resta visibile.
- **Template**: due pannelli (blu e rosso) che scorrono verso l'alto nelle navigazioni interne. Non parte al primo caricamento.
- **Smooth scroll**: Lenis (`lerp: 0.1`, ancore attive).
- **Marquee** e contatori (`CountUp`) in home.
- **Accessibilità**: con `prefers-reduced-motion` le durate sono azzerate in CSS, `ScrollReveal` non attacca le classi e `Template` salta la tendina.
- Overlay di rumore (`.noise-overlay`) con opacità 1.8%.

---

## 6. Convenzioni

- Lingua: italiano (`<html lang="it">`).
- Nuove squadre o articoli: aggiungere solo ai file dati; le pagine si generano da sole.
- Nuove pagine: cartella con `page.tsx` e `layout.tsx` per i metadata, poi link in navbar e footer.
- Colori: usare i token, non nuovi hex sparsi.
- Percorsi con alias `@/` verso `src/`.
