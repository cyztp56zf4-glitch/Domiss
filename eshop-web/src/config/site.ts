/**
 * HLAVNÍ KONFIGURACE WEBU
 * Tady změníte název značky, kontakty, IČO a adresu webu.
 * Všechny komponenty berou údaje odsud – nic dalšího přepisovat nemusíte.
 */

export const BRAND_NAME = "Domiss"; // ← pracovní název, přepište na finální značku

export const siteConfig = {
  name: BRAND_NAME,
  /** Krátký popis značky do patičky a meta tagů */
  tagline: "E-shopy na míru pro české podnikatele",
  description:
    "Navrhneme, postavíme a napojíme e-shop, který prodává. Shopify i vlastní řešení, napojení na platby, dopravce, Fakturoid, Heureku i ERP. Ceny od 14 990 Kč.",
  /** Produkční adresa webu (bez lomítka na konci). Nastavte i proměnnou NEXT_PUBLIC_SITE_URL na Vercelu. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.cz").replace(/\/$/, ""),
  locale: "cs_CZ",

  contact: {
    email: "info@example.cz", // ← [E-MAIL]
    phone: "+420 000 000 000", // ← [TELEFON] – zobrazovaný tvar
    phoneHref: "+420000000000", // ← [TELEFON] – bez mezer, pro odkaz tel:
    ico: "00000000", // ← [IČO]
    /** Jméno / obchodní firma provozovatele (do patičky a právních stránek) */
    operator: "[doplň jméno nebo název firmy]",
    address: "[doplň sídlo]",
  },

  /** Jak rychle odpovídáte na poptávky – zobrazuje se u formuláře */
  responseTime: "do 1 pracovního dne",

  /** Krátké výhody pod hlavním nadpisem */
  heroHighlights: ["Spuštění už do 14 dní", "Cena dohodnutá předem", "E-shop patří vám, ne nám"],

  social: {
    // Vyplňte URL a odkazy se zobrazí v patičce. Prázdné se nezobrazí.
    linkedin: "",
    instagram: "",
    facebook: "",
  },
} as const;

export const navItems = [
  { href: "/#pro-koho", label: "Pro koho" },
  { href: "/#cenik", label: "Ceník" },
  { href: "/#obory", label: "Obory" },
  { href: "/#kalkulacka", label: "Kalkulačka" },
  { href: "/#postup", label: "Postup" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#faq", label: "FAQ" },
] as const;
