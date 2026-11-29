/**
 * OBORY
 * Z tohoto souboru se generuje mřížka oborů na úvodní stránce i podstránky /obory/[slug].
 * Nový obor přidáte zkopírováním jednoho objektu. `icon` musí být klíč z `components/ui/industry-icon.tsx`.
 */

export type IndustryIconKey =
  | "shirt"
  | "cpu"
  | "sparkles"
  | "coffee"
  | "sofa"
  | "mountain"
  | "graduation"
  | "boxes";

export type Industry = {
  slug: string;
  name: string;
  icon: IndustryIconKey;
  /** Krátký text do mřížky */
  short: string;
  /** Nadpis podstránky */
  headline: string;
  /** Úvodní odstavec podstránky */
  intro: string;
  /** Co e-shop pro obor umí */
  features: { title: string; text: string }[];
  /** Typická napojení */
  integrations: string[];
  /** Doporučený balíček */
  recommended: "start" | "business" | "enterprise";
  /** Meta description podstránky */
  seoDescription: string;
};

export const industries: Industry[] = [
  {
    slug: "moda-a-obleceni",
    name: "Móda a oblečení",
    icon: "shirt",
    short: "Varianty velikostí a barev, tabulky velikostí a snadné výměny.",
    headline: "E-shop s módou, ze kterého se nevrací polovina objednávek.",
    intro:
      "V módě rozhoduje první dojem a správná velikost. Postavíme e-shop, kde zákazník rychle najde svůj střih, vidí produkt z každého úhlu a vrácení zboží vyřeší sám – bez e-mailů a telefonátů.",
    features: [
      { title: "Varianty bez chaosu", text: "Velikosti, barvy a materiály u jednoho produktu, sklad hlídaný pro každou kombinaci zvlášť." },
      { title: "Tabulky velikostí", text: "Přehledné tabulky a doporučení střihu přímo u produktu. Méně vratek, méně dotazů." },
      { title: "Lookbooky a kolekce", text: "Celé outfity jedním klikem, sezónní kolekce a stránky, které vypadají jako magazín." },
      { title: "Výměny a vratky online", text: "Zákazník si vratku zadá sám, vy jen schválíte. Štítek pro Zásilkovnu se vygeneruje automaticky." },
      { title: "Upozornění na naskladnění", text: "Došla vám velikost M? Zákazník zadá e-mail a ozveme se mu ve chvíli, kdy je zpět." },
      { title: "Instagram a Meta katalog", text: "Produkty propojené s Instagramem a Facebookem, nákup přímo z příspěvku." },
    ],
    integrations: ["Shopify", "Zásilkovna", "Instagram Shopping", "Meta katalog", "Klaviyo / Ecomail", "Fakturoid"],
    recommended: "business",
    seoDescription: "E-shop s oblečením na míru: varianty velikostí, tabulky velikostí, lookbooky, vratky online a napojení na Instagram.",
  },
  {
    slug: "elektronika-a-gadgety",
    name: "Elektronika a gadgety",
    icon: "cpu",
    short: "Filtry podle parametrů, srovnání produktů a feedy pro srovnávače.",
    headline: "Elektronika se prodává na parametrech. Váš e-shop je musí umět ukázat.",
    intro:
      "Zákazník v elektronice srovnává – výkon, kapacitu, kompatibilitu i cenu na Heurece. Postavíme e-shop s chytrými filtry, srovnáním produktů a feedy, které vás dostanou nahoru ve srovnávačích.",
    features: [
      { title: "Filtry podle parametrů", text: "Úhlopříčka, kapacita, konektory, kompatibilita. Filtrování, které nezdržuje." },
      { title: "Srovnání produktů", text: "Dva až čtyři modely vedle sebe, rozdíly zvýrazněné. Rozhodnutí bez odchodu na jiný web." },
      { title: "Heureka a Zboží.cz", text: "Automaticky aktualizované XML feedy s parametry, dostupností a doručením." },
      { title: "Příslušenství a cross-sell", text: "K telefonu obal, k notebooku brašnu. Doporučení, která zvyšují hodnotu košíku." },
      { title: "Záruky a servis", text: "Rozšířené záruky, sériová čísla a online reklamace bez papírování." },
      { title: "Napojení na dodavatele", text: "Import cen a skladovosti od distributorů, dropshipping bez ručního přepisování." },
    ],
    integrations: ["Heureka", "Zboží.cz", "Google Merchant", "Feedy distributorů", "PPL / DPD", "Pohoda"],
    recommended: "business",
    seoDescription: "E-shop s elektronikou: filtry podle parametrů, srovnání produktů, feedy Heureka a Zboží.cz a import od distributorů.",
  },
  {
    slug: "kosmetika-a-zdravi",
    name: "Kosmetika a zdraví",
    icon: "sparkles",
    short: "Předplatné, složení produktů a věrnostní programy.",
    headline: "Kosmetika, ke které se zákaznice vrací. Každý měsíc.",
    intro:
      "Kosmetika a doplňky stravy žijí z opakovaných nákupů. Navrhneme e-shop, který buduje důvěru přehledným složením, a pak zákaznici udrží předplatným a věrnostním programem.",
    features: [
      { title: "Předplatné", text: "Krém nebo vitamíny automaticky jednou za měsíc. Pravidelný příjem bez další reklamy." },
      { title: "Složení a certifikace", text: "INCI složení, alergeny a certifikace přehledně u každého produktu." },
      { title: "Poradce výběru", text: "Krátký kvíz podle typu pleti nebo potřeby, který doporučí konkrétní produkty." },
      { title: "Věrnostní program", text: "Body za nákup, slevy pro stálé zákaznice, dárky k objednávce." },
      { title: "Sady a balíčky", text: "Rutiny a dárkové sady složené z jednotlivých produktů se správným odpisem skladu." },
      { title: "Šarže a expirace", text: "Evidence šarží a data spotřeby pro doplňky stravy i kosmetiku." },
    ],
    integrations: ["Shopify Subscriptions", "Ecomail / Klaviyo", "Zásilkovna", "Fakturoid", "Heureka", "Google Analytics 4"],
    recommended: "business",
    seoDescription: "E-shop s kosmetikou a doplňky stravy: předplatné, složení produktů, poradce výběru a věrnostní program.",
  },
  {
    slug: "potraviny-a-napoje",
    name: "Potraviny a nápoje",
    icon: "coffee",
    short: "Rozvoz, chlazené zboží, předplatné a ověření věku.",
    headline: "Káva, víno nebo farmářské bedýnky. Online a bez starostí s logistikou.",
    intro:
      "Prodej potravin má svá pravidla: trvanlivost, chlazení, doručovací okna, alergeny a u alkoholu i ověření věku. Postavíme e-shop, který tohle všechno řeší za vás.",
    features: [
      { title: "Doručovací okna", text: "Výběr dne a času doručení, omezení podle PSČ a vlastní rozvoz." },
      { title: "Předplatné", text: "Káva, čaj nebo bedýnka každý týden. Zákazník si frekvenci mění sám." },
      { title: "Alergeny a nutriční hodnoty", text: "Povinné údaje podle legislativy, přehledně a bez ručního psaní." },
      { title: "Ověření věku", text: "Potvrzení plnoletosti u alkoholu a tabáku přímo v objednávce." },
      { title: "Chlazená doprava", text: "Pravidla dopravy podle typu zboží – chlazené jen vlastním rozvozem nebo vybraným dopravcem." },
      { title: "Firemní objednávky", text: "Dárkové balíčky pro firmy, hromadné objednávky a faktura na IČO." },
    ],
    integrations: ["Shopify", "Vlastní rozvoz", "Zásilkovna", "PPL", "iDoklad", "Ecomail"],
    recommended: "start",
    seoDescription: "E-shop s potravinami a nápoji: doručovací okna, předplatné, alergeny, ověření věku a chlazená doprava.",
  },
  {
    slug: "dum-a-zahrada",
    name: "Dům a zahrada",
    icon: "sofa",
    short: "Nadrozměrné zboží, konfigurátory a doprava podle hmotnosti.",
    headline: "Nábytek, dekorace i zahradní technika. E-shop, který zvládne i paletu.",
    intro:
      "Velké a těžké zboží potřebuje jinou logistiku i jinou prezentaci. Postavíme e-shop s výpočtem dopravy podle rozměrů, konfigurátorem a inspiracemi, které prodávají celé interiéry.",
    features: [
      { title: "Doprava podle rozměrů", text: "Automatický výpočet ceny podle hmotnosti a objemu, paletová přeprava, vynáška." },
      { title: "Konfigurátor produktu", text: "Rozměr, látka, barva, provedení. Cena se přepočítává okamžitě." },
      { title: "Inspirace a interiéry", text: "Fotky prostorů s klikacími produkty – zákazník nakoupí celý pokoj." },
      { title: "Vzorky materiálů", text: "Objednávka vzorků látek nebo dekorů zdarma či za symbolickou cenu." },
      { title: "Sezónní nabídky", text: "Zahradní sezóna, Vánoce, výprodeje. Kampaně připravené dopředu a spouštěné automaticky." },
      { title: "Montáž a služby", text: "Doobjednání montáže, odvozu starého nábytku nebo prodloužené záruky." },
    ],
    integrations: ["Shopify", "Paletová přeprava", "DPD / Geis", "Heureka", "Pohoda", "Google Merchant"],
    recommended: "business",
    seoDescription: "E-shop pro dům a zahradu: doprava podle rozměrů, konfigurátor produktu, inspirace s klikacími produkty a montáž.",
  },
  {
    slug: "sport-a-outdoor",
    name: "Sport a outdoor",
    icon: "mountain",
    short: "Technické parametry, půjčovna, sezónní kampaně a prodej do zahraničí.",
    headline: "Sportovní e-shop, který drží tempo se sezónou.",
    intro:
      "Sport a outdoor se prodávají ve vlnách a čím dál víc i do zahraničí. Postavíme e-shop s technickými parametry, rezervacemi a prodejem na Slovensko, do Polska nebo Německa.",
    features: [
      { title: "Technické parametry", text: "Hmotnost, vodní sloupec, materiál, velikostní tabulky výrobců. Vše filtrovatelné." },
      { title: "Půjčovna a rezervace", text: "Půjčení vybavení na konkrétní termín s kalendářem dostupnosti a zálohou." },
      { title: "Více zemí a měn", text: "Ceny v eurech a zlotých, překlady a doprava pro každý trh zvlášť." },
      { title: "Sezónní kampaně", text: "Lyžařská sezóna, letní výprodej. Bannery, slevy a e-maily naplánované dopředu." },
      { title: "Komunita a obsah", text: "Návody, recenze vybavení a blog, který přivádí návštěvnost z Googlu." },
      { title: "Servis a údržba", text: "Objednávka servisu kola nebo broušení lyží přímo v e-shopu." },
    ],
    integrations: ["Shopify Markets", "Zásilkovna CZ/SK", "DPD Europe", "Klaviyo", "Fakturoid", "Heureka SK"],
    recommended: "business",
    seoDescription: "E-shop se sportovním a outdoorovým vybavením: technické parametry, půjčovna, prodej do zahraničí a sezónní kampaně.",
  },
  {
    slug: "digitalni-produkty-a-kurzy",
    name: "Digitální produkty a kurzy",
    icon: "graduation",
    short: "Okamžité doručení, online kurzy, licence a členské sekce.",
    headline: "Prodávejte znalosti. Doručení zařídí e-shop, i ve tři ráno.",
    intro:
      "E-booky, šablony, online kurzy nebo software. U digitálních produktů je výhodou okamžité doručení a nulové náklady na sklad – pokud je e-shop správně nastavený.",
    features: [
      { title: "Okamžité doručení", text: "Odkaz ke stažení nebo přístup do kurzu hned po zaplacení. Bez ruční práce." },
      { title: "Online kurzy a členství", text: "Lekce, moduly, postup studenta a uzamčený obsah pro platící členy." },
      { title: "Licence a klíče", text: "Automatické generování licenčních klíčů a omezení počtu stažení." },
      { title: "Předplatné a splátky", text: "Měsíční členství nebo kurz rozložený do splátek – vyšší konverze u dražších produktů." },
      { title: "Fakturace pro OSS", text: "Správné DPH při prodeji digitálního obsahu do celé EU." },
      { title: "Prodejní stránky", text: "Landing pages s odpočtem, upsellem a order bumpem, které zvyšují tržbu z každého nákupu." },
    ],
    integrations: ["Shopify", "Stripe / GoPay", "Fakturoid", "Ecomail / Mailchimp", "Vimeo", "Zapier"],
    recommended: "start",
    seoDescription: "E-shop s digitálními produkty a online kurzy: okamžité doručení, členské sekce, licence, předplatné a DPH OSS.",
  },
  {
    slug: "b2b-velkoobchod",
    name: "B2B velkoobchod",
    icon: "boxes",
    short: "Individuální ceníky, napojení na ERP a objednávky na fakturu.",
    headline: "B2B portál, který odbaví objednávky dřív, než zazvoní telefon.",
    intro:
      "Velkoobchodní zákazníci chtějí své ceny, rychlé opakované objednávky a platbu na fakturu. Napojíme e-shop na vaše ERP, aby obchodníci místo přepisování objednávek prodávali.",
    features: [
      { title: "Individuální ceníky", text: "Cenové hladiny, slevy podle odběru a ceny pro konkrétního zákazníka ze systému." },
      { title: "Napojení na ERP", text: "Obousměrná synchronizace s Pohodou, Money S3 nebo jiným ERP – produkty, ceny, sklady, objednávky." },
      { title: "Rychlé objednávky", text: "Objednávka podle kódů, nahrání CSV a opakování předchozích objednávek." },
      { title: "Platba na fakturu", text: "Kreditní limity, splatnost podle zákazníka a přehled neuhrazených faktur." },
      { title: "Firemní účty", text: "Více uživatelů pod jednou firmou, schvalování objednávek a role nákupčích." },
      { title: "Více skladů", text: "Dostupnost v reálném čase napříč sklady a pobočkami." },
    ],
    integrations: ["Pohoda", "Money S3", "ABRA Flexi", "Helios", "Shopify Plus B2B", "Headless / API"],
    recommended: "enterprise",
    seoDescription: "B2B e-shop a velkoobchodní portál: individuální ceníky, napojení na Pohodu a Money S3, platba na fakturu a firemní účty.",
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
