/**
 * PORTFOLIO
 * Teď obsahuje jen ZŘETELNĚ OZNAČENÉ UKÁZKOVÉ PROJEKTY (koncepty, ne skuteční klienti).
 * Až budete mít reálné reference, přidejte je s `kind: "reference"` a vyplňte `client`, `url`
 * a případně `image` (cesta k obrázku ve složce /public, např. "/portfolio/klient.jpg").
 * Ukázkové projekty pak můžete smazat nebo ponechat.
 */

export type PortfolioItem = {
  kind: "ukazka" | "reference";
  /** Název projektu / značky */
  name: string;
  /** Skutečný klient – jen u referencí */
  client?: string;
  url?: string;
  /** Obrázek ve /public – pokud chybí, vykreslí se mockup podle `theme` */
  image?: string;
  industry: string;
  packageName: string;
  description: string;
  highlights: string[];
  /** Měřitelné výsledky – vyplňujte jen u skutečných referencí */
  results?: { label: string; value: string }[];
  theme: {
    bg: string;
    surface: string;
    ink: string;
    accent: string;
    /** Tvar produktů v mockupu */
    shape: "tall" | "square" | "round";
    layout: "grid" | "hero" | "list";
  };
};

export const portfolio: PortfolioItem[] = [
  {
    kind: "ukazka",
    name: "Atelier Lna",
    industry: "Móda a oblečení",
    packageName: "Business",
    description: "Koncept e-shopu s lněným oblečením. Editoriální design, lookbooky a tabulky velikostí u každého střihu.",
    highlights: ["Lookbook s klikacími produkty", "Vratky online", "Instagram Shopping"],
    theme: { bg: "#f3eee6", surface: "#e6ddcf", ink: "#3b3328", accent: "#9c6b3f", shape: "tall", layout: "hero" },
  },
  {
    kind: "ukazka",
    name: "Voltik",
    industry: "Elektronika a gadgety",
    packageName: "Business",
    description: "Koncept e-shopu s příslušenstvím k elektronice. Filtry podle kompatibility a srovnání produktů.",
    highlights: ["Filtry podle parametrů", "Feedy Heureka a Zboží.cz", "Import od distributora"],
    theme: { bg: "#0f1115", surface: "#1b1f27", ink: "#e8ebf0", accent: "#38d39f", shape: "square", layout: "grid" },
  },
  {
    kind: "ukazka",
    name: "Bylinná dílna",
    industry: "Kosmetika a zdraví",
    packageName: "Start",
    description: "Koncept e-shopu s přírodní kosmetikou na Shopify. Předplatné a přehledné složení produktů.",
    highlights: ["Předplatné", "Kvíz podle typu pleti", "Spuštění do 14 dní"],
    theme: { bg: "#eef2ea", surface: "#dfe7d8", ink: "#2c3a2a", accent: "#5b7f4f", shape: "round", layout: "grid" },
  },
  {
    kind: "ukazka",
    name: "Pražírna Kopec",
    industry: "Potraviny a nápoje",
    packageName: "Start",
    description: "Koncept e-shopu malé pražírny kávy. Předplatné čerstvé kávy a firemní objednávky.",
    highlights: ["Kávové předplatné", "Doručovací okna", "Faktura na IČO"],
    theme: { bg: "#1c1512", surface: "#2b211c", ink: "#f4e9df", accent: "#e0893e", shape: "tall", layout: "hero" },
  },
  {
    kind: "ukazka",
    name: "Stavmat B2B",
    industry: "B2B velkoobchod",
    packageName: "Enterprise",
    description: "Koncept B2B portálu pro velkoobchod se stavebním materiálem. Individuální ceníky a napojení na Pohodu.",
    highlights: ["Ceníky podle zákazníka", "Obousměrná synchronizace s Pohodou", "Objednávka z CSV"],
    theme: { bg: "#f4f6f8", surface: "#e3e8ee", ink: "#1b2530", accent: "#e2531f", shape: "square", layout: "list" },
  },
  {
    kind: "ukazka",
    name: "Trailpoint",
    industry: "Sport a outdoor",
    packageName: "Business",
    description: "Koncept outdoorového e-shopu pro CZ, SK a PL. Technické parametry, půjčovna a ceny ve třech měnách.",
    highlights: ["3 trhy, 3 měny", "Půjčovna s kalendářem", "Sezónní kampaně"],
    theme: { bg: "#e9eef0", surface: "#d4dee2", ink: "#16262d", accent: "#1f7a8c", shape: "square", layout: "grid" },
  },
];
