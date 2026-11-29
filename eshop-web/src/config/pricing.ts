/**
 * CENÍK A KALKULAČKA
 * Všechny ceny na webu (balíčky, správa, splátky i kalkulačka) se berou z tohoto souboru.
 * Ceny jsou v Kč. Neplátce/plátce DPH upravte v `vatNote`.
 */

export const vatNote = "Ceny jsou uvedeny bez DPH."; // ← případně „Nejsem plátce DPH.“

export type PackageId = "start" | "business" | "enterprise";

export type Package = {
  id: PackageId;
  name: string;
  /** Cena „od“ v Kč */
  priceFrom: number;
  /** Text místo ceny (např. u Enterprise) */
  priceLabel?: string;
  tagline: string;
  delivery: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  cta: string;
};

export const packages: Package[] = [
  {
    id: "start",
    name: "Start",
    priceFrom: 14990,
    tagline: "Pro živnostníky a první e-shop. Rychle, levně a správně.",
    delivery: "Předání do 14 dní",
    features: [
      "E-shop na Shopify",
      "Šablona upravená na vaši značku",
      "Až 50 produktů včetně importu",
      "Platby kartou, Apple Pay a Google Pay",
      "Doprava přes Zásilkovnu a PPL",
      "Obchodní podmínky, GDPR a reklamace",
      "Zaškolení do správy",
    ],
    cta: "Chci balíček Start",
  },
  {
    id: "business",
    name: "Business",
    priceFrom: 39990,
    tagline: "Pro firmy, které chtějí automatizovat a růst.",
    delivery: "Předání za 4–6 týdnů",
    highlighted: true,
    badge: "Nejoblíbenější",
    features: [
      "Vše z balíčku Start",
      "Vlastní design podle vaší značky",
      "Napojení na Fakturoid nebo iDoklad",
      "XML feedy pro Heureku a Zboží.cz",
      "SEO základ: struktura, metadata, rychlost",
      "E-mailový marketing a opuštěné košíky",
      "Až 1 000 produktů",
    ],
    cta: "Chci balíček Business",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceFrom: 99990,
    priceLabel: "Individuálně",
    tagline: "Pro velké firmy, B2B a e-shopy napojené na celou firmu.",
    delivery: "Harmonogram na míru",
    features: [
      "Napojení na ERP (Pohoda, Money S3 a další)",
      "B2B ceníky, velkoobchod a schvalování objednávek",
      "Více jazyků a měn",
      "Více skladů a dostupnost v reálném čase",
      "Headless řešení pro maximální výkon",
      "Dedikovaný projektový manažer",
    ],
    cta: "Domluvit konzultaci",
  },
];

export const maintenance = {
  name: "Správa a rozvoj",
  priceFrom: 1490,
  period: "měsíc",
  tagline: "E-shop po spuštění nekončí. Postaráme se, aby běžel, byl v bezpečí a dál vydělával.",
  features: [
    "Aktualizace, zálohy a bezpečnost",
    "Hlídání dostupnosti 24/7",
    "Drobné úpravy a nové funkce",
    "Prioritní podpora e-mailem i telefonem",
    "Měsíční přehled výkonu a doporučení",
  ],
};

/** Splátky – přepínač „jednorázově / na splátky“ u ceníku */
export const installments = {
  enabled: true,
  months: 12,
  /** Navýšení v procentech (0 = bez navýšení) */
  markupPercent: 0,
  note: "Splátky po dohodě, bez navýšení. První splátka při podpisu smlouvy.", // ← upravte podle skutečných podmínek
};

export function monthlyInstallment(price: number) {
  const total = price * (1 + installments.markupPercent / 100);
  return Math.ceil(total / installments.months / 10) * 10;
}

/* ------------------------------------------------------------------ */
/* KALKULAČKA                                                          */
/* ------------------------------------------------------------------ */

export const calculator = {
  companyTypes: [
    { id: "zivnostnik", label: "Živnostník / začínám", description: "První e-shop, rozumný rozpočet", base: 14990 },
    { id: "firma", label: "Rostoucí firma", description: "Stovky objednávek, chci automatizovat", base: 39990 },
    { id: "enterprise", label: "Velká firma / B2B", description: "Napojení na firemní systémy", base: 99990 },
  ],
  productTiers: [
    { id: "50", label: "do 50", price: 0 },
    { id: "500", label: "do 500", price: 6000 },
    { id: "1000", label: "do 1 000", price: 12000 },
    { id: "5000", label: "do 5 000", price: 25000 },
    { id: "more", label: "5 000+", price: 45000 },
  ],
  features: [
    { id: "payments", label: "Platby kartou a Apple/Google Pay", price: 0, hint: "V ceně" },
    { id: "shipping", label: "Doprava (Zásilkovna, PPL, DPD)", price: 0, hint: "V ceně" },
    { id: "design", label: "Vlastní design", price: 18000 },
    { id: "invoicing", label: "Fakturace (Fakturoid / iDoklad)", price: 6000 },
    { id: "feeds", label: "Feedy Heureka a Zboží.cz", price: 5000 },
    { id: "email", label: "E-mailový marketing", price: 5000 },
    { id: "seo", label: "SEO a migrace ze starého webu", price: 9000 },
    { id: "languages", label: "Více jazyků a měn", price: 18000 },
    { id: "b2b", label: "B2B ceníky a velkoobchod", price: 30000 },
    { id: "erp", label: "Napojení na ERP (Pohoda, Money S3)", price: 35000 },
    { id: "warehouses", label: "Více skladů", price: 15000 },
  ],
  /** Horní hranice orientačního rozpětí (1.3 = +30 %) */
  rangeMultiplier: 1.3,
} as const;

export type CompanyTypeId = (typeof calculator.companyTypes)[number]["id"];
export type ProductTierId = (typeof calculator.productTiers)[number]["id"];
export type FeatureId = (typeof calculator.features)[number]["id"];

/** Funkce, které už jsou obsažené v základu daného typu firmy (neúčtují se znovu) */
const includedByType: Record<CompanyTypeId, FeatureId[]> = {
  zivnostnik: ["payments", "shipping"],
  firma: ["payments", "shipping", "design", "invoicing", "feeds", "email"],
  enterprise: ["payments", "shipping", "design", "invoicing", "feeds", "email", "seo"],
};

export function isIncluded(type: CompanyTypeId, feature: FeatureId) {
  return includedByType[type].includes(feature);
}

export function calculatePrice(type: CompanyTypeId, tier: ProductTierId, features: FeatureId[]) {
  const base = calculator.companyTypes.find((t) => t.id === type)?.base ?? 0;
  const tierPrice = calculator.productTiers.find((t) => t.id === tier)?.price ?? 0;
  const extras = calculator.features
    .filter((f) => features.includes(f.id) && !isIncluded(type, f.id))
    .reduce((sum, f) => sum + f.price, 0);
  const from = base + tierPrice + extras;
  const to = Math.round((from * calculator.rangeMultiplier) / 1000) * 1000;

  let recommended: PackageId = "start";
  if (type === "enterprise" || features.includes("erp") || features.includes("b2b") || from >= 90000) {
    recommended = "enterprise";
  } else if (type === "firma" || from >= 30000) {
    recommended = "business";
  }

  return { from, to, recommended };
}
