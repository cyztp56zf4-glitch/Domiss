# Prodejní web – tvorba e-shopů na míru

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · lucide-react · Resend

Jednostránkový prodejní web s podstránkami oborů, kalkulačkou ceny a poptávkovým formulářem.
Všechny stránky jsou předgenerované jako statické HTML, na serveru běží jen odesílání poptávky (`/api/poptavka`).

![Úvod](docs/screenshots/final-hero.png)

---

## 1. Spuštění lokálně

Potřebujete Node.js 20 nebo novější.

```bash
cd eshop-web
npm install
cp .env.example .env.local   # a vyplňte hodnoty (viz bod 4)
npm run dev                  # http://localhost:3000
```

Další příkazy:

| Příkaz          | Co dělá                                   |
| --------------- | ----------------------------------------- |
| `npm run build` | produkční build (zároveň kontrola typů)   |
| `npm run start` | spustí produkční build lokálně            |
| `npm run lint`  | kontrola kódu (ESLint)                    |

Bez `RESEND_API_KEY` formulář v režimu `npm run dev` funguje – poptávka se jen vypíše do konzole.

---

## 2. Kde co změnit

| Co chcete změnit                                   | Soubor                                  |
| -------------------------------------------------- | --------------------------------------- |
| **Název značky**, kontakty, IČO, sídlo, sociální sítě | `src/config/site.ts`                    |
| **Ceny balíčků**, správa, splátky, DPH, kalkulačka | `src/config/pricing.ts`                 |
| **Obory** a jejich podstránky `/obory/[slug]`      | `src/data/industries.ts`                |
| Časté otázky (FAQ)                                 | `src/data/faq.ts`                       |
| Karty „Pro koho“                                   | `src/data/audience.ts`                  |
| Kroky „Jak to probíhá“                             | `src/data/process.ts`                   |
| Portfolio / reference                              | `src/data/portfolio.ts`                 |
| Recenze                                            | `src/data/testimonials.ts`              |
| Texty hero sekce                                   | `src/components/sections/hero.tsx`      |
| Sekce „V ceně každého e-shopu“                     | `src/components/sections/included.tsx`  |
| Právní stránky                                     | `src/app/obchodni-podminky`, `src/app/ochrana-osobnich-udaju`, `src/app/cookies` |
| Akcentová barva a barvy světlého/tmavého režimu    | `src/app/globals.css` (proměnné `--accent…`) |
| Logo (ikona)                                       | `src/components/logo.tsx`, `src/app/icon.svg` |

### Značka
Název je v jediné konstantě `BRAND_NAME` v `src/config/site.ts` (teď pracovní název „Domiss“).
Promítne se do hlavičky, patičky, titulků, Open Graph obrázku i strukturovaných dat.

### Ceny
V `src/config/pricing.ts` změníte:
- `packages` – názvy, ceny „od“, popisy a seznam funkcí balíčků Start / Business / Enterprise,
- `maintenance` – měsíční správa a rozvoj,
- `installments` – přepínač „jednorázově / na splátky“ (počet měsíců, navýšení, poznámka; `enabled: false` přepínač skryje),
- `vatNote` – poznámka o DPH,
- `calculator` – základní ceny podle typu firmy, příplatky za počet produktů a za jednotlivé funkce.

Ceny se automaticky propíšou do ceníku, karet, kalkulačky, FAQ i strukturovaných dat pro Google.

### Obory
Každý objekt v `src/data/industries.ts` = jedna karta na úvodu + jedna podstránka.
Nový obor přidáte zkopírováním objektu (unikátní `slug`, `icon` musí být jeden z klíčů v `src/components/ui/industry-icon.tsx`).
Sitemap a výběr oboru ve formuláři se aktualizují samy.

### Portfolio a recenze
- Portfolio teď obsahuje jen **zřetelně označené ukázkové projekty**. Reálnou referenci přidáte s `kind: "reference"`, vyplňte `client`, `url`, případně `image` (obrázek do `public/portfolio/…`) a `results`.
- Recenze: pole v `src/data/testimonials.ts` je prázdné, sekce se proto nezobrazuje. Jakmile přidáte první skutečnou recenzi, sekce se objeví sama.

### Právní stránky
Jsou to šablony – místa označená **[doplň]** vyplňte a texty si nechte zkontrolovat advokátem.

---

## 3. Formulář a ochrana proti spamu

- Validace na klientu i serveru se sdíleným schématem (`src/lib/inquiry.ts`, knihovna Zod).
- Honeypot pole + minimální doba vyplnění (3 s) – boti dostanou „úspěch“, ale nic se neodešle.
- Jednoduchý rate limit: max. 5 poptávek za 10 minut z jedné IP.
- Kalkulačka a tlačítka v ceníku formulář předvyplní (balíček, rozpočet, konfigurace ve zprávě).

---

## 4. Nastavení Resend (odesílání poptávek)

1. Založte účet na [resend.com](https://resend.com).
2. V **Domains** přidejte svou doménu a do DNS doplňte záznamy, které Resend ukáže (SPF, DKIM). Počkejte na ověření.
3. V **API Keys** vytvořte klíč s oprávněním „Sending access“.
4. Do `.env.local` (lokálně) a do Environment Variables na Vercelu nastavte:

```bash
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL="Poptávky <poptavky@vase-domena.cz>"   # adresa na ověřené doméně
INQUIRY_TO_EMAIL=vas@email.cz                             # kam poptávky chodí, víc adres oddělte čárkou
NEXT_PUBLIC_SITE_URL=https://www.vase-domena.cz
```

Pro první test bez vlastní domény lze jako odesílatele použít `onboarding@resend.dev` – Resend ale v tom případě doručuje jen na e-mail, kterým jste se registrovali.
Odpověď na e-mail s poptávkou jde rovnou zákazníkovi (nastavené `replyTo`).

---

## 5. Nasazení na Vercel

1. Nahrajte repozitář na GitHub (už tam je).
2. Na [vercel.com](https://vercel.com) → **Add New… → Project** → vyberte repozitář.
3. **Root Directory** nastavte na `eshop-web` (web je v podsložce repozitáře). Framework se rozpozná sám (Next.js).
4. V **Environment Variables** přidejte proměnné z bodu 4.
5. Klikněte na **Deploy**.
6. V **Settings → Domains** připojte vlastní doménu a zkontrolujte, že `NEXT_PUBLIC_SITE_URL` odpovídá finální adrese (používá se v sitemapě, Open Graph a strukturovaných datech). Po změně proměnné spusťte nový deploy.

---

## 6. SEO a kvalita

- Meta tagy a Open Graph pro každou stránku, generovaný OG obrázek (`src/app/opengraph-image.tsx`).
- `sitemap.xml` a `robots.txt` se generují automaticky (`src/app/sitemap.ts`, `src/app/robots.ts`).
- Strukturovaná data: Organization, WebSite, Service (s nabídkou balíčků), FAQPage a BreadcrumbList na podstránkách oborů.
- Tmavý režim podle systému + ruční přepínač, respektuje „omezit pohyb“ (prefers-reduced-motion).
- Cookie lišta ukládá souhlas do `localStorage` (`cookie-consent`). Funkce `getCookieConsent()` v `src/components/cookie-bar.tsx` vám řekne, zda smíte načíst analytiku – při změně volby se vyvolá událost `cookie-consent-change`.
- Lighthouse (lokální produkční build): mobil 99 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100.

---

## Struktura

```
src/
  app/                    stránky (úvod, /obory/[slug], právní stránky, API, sitemap, robots, OG obrázek)
  components/
    sections/             sekce úvodní stránky (hero, ceník, kalkulačka, formulář…)
    ui/                   drobné stavební prvky (tlačítka, sekce, animace)
  config/                 site.ts (značka, kontakty), pricing.ts (ceny)
  data/                   obsah: obory, FAQ, portfolio, recenze…
  lib/                    formátování, validace formuláře, strukturovaná data
```
