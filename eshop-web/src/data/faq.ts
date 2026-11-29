/**
 * ČASTÉ OTÁZKY
 * Z tohoto souboru se generuje sekce FAQ i strukturovaná data FAQPage pro Google.
 */
import { installments, maintenance, packages } from "@/config/pricing";
import { formatCZK } from "@/lib/format";

const start = packages.find((p) => p.id === "start")!;
const business = packages.find((p) => p.id === "business")!;
const enterprise = packages.find((p) => p.id === "enterprise")!;

export const faq: { question: string; answer: string }[] = [
  {
    question: "Kolik stojí e-shop na míru?",
    answer: `Jednodušší e-shop na Shopify s upravenou šablonou začíná na ${formatCZK(start.priceFrom)}. E-shop s vlastním designem, napojením na fakturaci a srovnávače vychází od ${formatCZK(business.priceFrom)}. Řešení s napojením na ERP a B2B funkcemi naceňujeme individuálně, obvykle od ${formatCZK(enterprise.priceFrom)}. Přesnou cenu znáte vždy předem – po konzultaci dostanete nabídku s pevnou částkou.`,
  },
  {
    question: "Jak dlouho trvá, než e-shop spustíme?",
    answer:
      "Balíček Start předáváme do 14 dní od dodání podkladů. E-shop s vlastním designem a napojeními trvá obvykle 4–6 týdnů. U velkých projektů s ERP sestavíme harmonogram na míru, typicky 2–4 měsíce. Nejčastěji zdržují podklady – produkty, fotky a texty – proto vám s nimi pomůžeme.",
  },
  {
    question: "Shopify, nebo vlastní řešení?",
    answer:
      "Pro většinu e-shopů doporučujeme Shopify: je rychlé, bezpečné, nemusíte řešit hosting ani aktualizace a funguje s českými platbami i dopravci. Vlastní (headless) řešení dává smysl u velkých objemů, složitého B2B nebo specifických integrací. Na konzultaci vám upřímně řekneme, co se vám vyplatí – i kdyby to byla levnější varianta.",
  },
  {
    question: "Komu e-shop patří?",
    answer:
      "Vám. E-shop, doména, data o zákaznících i obsah jsou vaše. Účet na Shopify je založený na vás, k vlastnímu kódu dostanete přístup. Pokud se jednou rozhodnete pokračovat s někým jiným, předáme vše bez poplatků a bez zdržování.",
  },
  {
    question: "Kdo se o e-shop stará po spuštění?",
    answer: `Můžete ho spravovat sami – produkty, objednávky a obsah zvládnete bez programátora a ke spuštění patří zaškolení. Pokud chcete mít klid, nabízíme správu a rozvoj od ${formatCZK(maintenance.priceFrom)} měsíčně: aktualizace, zálohy, hlídání dostupnosti, drobné úpravy a pravidelné doporučení, co zlepšit.`,
  },
  {
    question: "Jaké platby a dopravce e-shop podporuje?",
    answer:
      "Platby kartou, Apple Pay, Google Pay, bankovním převodem, na dobírku i rychlé platební tlačítko bank přes GoPay, Comgate nebo Stripe. Z dopravců nejčastěji napojujeme Zásilkovnu, PPL, DPD, Českou poštu a Balíkovnu, u velkého zboží paletovou přepravu. Štítky se generují automaticky.",
  },
  {
    question: "Řešíte i obchodní podmínky a GDPR?",
    answer:
      "Ano. Součástí každého balíčku jsou obchodní podmínky, reklamační řád, informace o zpracování osobních údajů a cookie lišta podle aktuální legislativy. Připravíme je podle vzorů pro e-shopy a nastavíme je ve vašem obchodě. Pro složitější případy (B2B, prodej do zahraničí) doporučíme ověření advokátem.",
  },
  {
    question: "Bude e-shop vidět ve vyhledávání?",
    answer:
      "Každý e-shop stavíme s ohledem na SEO: rychlé načítání, správná struktura, metadata, strukturovaná data a sitemapa. V balíčku Business navíc připravíme SEO základ – analýzu klíčových slov a optimalizaci kategorií. Dlouhodobou práci na obsahu a odkazech nabízíme v rámci správy a rozvoje.",
  },
  {
    question: "Převedete můj starý e-shop?",
    answer:
      "Ano. Přeneseme produkty, kategorie, zákazníky i historii objednávek z Shoptetu, WooCommerce, PrestaShopu nebo vlastního řešení. Nastavíme přesměrování starých adres, abyste nepřišli o pozice ve vyhledávání, a spuštění naplánujeme tak, aby e-shop nebyl ani hodinu mimo provoz.",
  },
  {
    question: "Dá se e-shop zaplatit na splátky?",
    answer: installments.enabled
      ? `Ano. Cenu e-shopu můžete rozložit až do ${installments.months} měsíčních splátek${installments.markupPercent === 0 ? " bez navýšení" : ""}. Podmínky upřesníme v nabídce. U ceníku si můžete přepnout zobrazení cen na splátky.`
      : "Po domluvě je možné platbu rozložit do několika částí podle fází projektu – typicky záloha, platba po schválení návrhu a doplatek při spuštění.",
  },
];
