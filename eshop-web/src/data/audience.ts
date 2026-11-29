/** PRO KOHO – tři cílové skupiny */
import type { PackageId } from "@/config/pricing";

export const audiences: {
  title: string;
  headline: string;
  text: string;
  points: string[];
  packageId: PackageId;
}[] = [
  {
    title: "Živnostníci a začínající",
    headline: "Začněte prodávat do 14 dní.",
    text: "Bez zbytečných funkcí a bez rozpočtu za statisíce. Nastavíme platby, Zásilkovnu i obchodní podmínky a naučíme vás e-shop spravovat bez programátora.",
    points: ["Hotovo do 14 dní", "Správa zvládnutelná z mobilu", "Žádné skryté měsíční poplatky"],
    packageId: "start",
  },
  {
    title: "Rostoucí firmy",
    headline: "Méně přepisování, víc objednávek.",
    text: "Máte první stovky objednávek a Excel přestává stačit. Napojíme fakturaci, srovnávače a e-mailing, aby e-shop běžel sám a vy se věnovali růstu.",
    points: ["Faktury z Fakturoidu nebo iDokladu automaticky", "Feedy pro Heureku a Zboží.cz", "Design podle vaší značky"],
    packageId: "business",
  },
  {
    title: "Velké firmy a B2B",
    headline: "E-shop jako součást firmy, ne ostrov.",
    text: "Napojení na Pohodu nebo Money S3, velkoobchodní ceníky, více skladů, jazyků a měn. Navrhneme architekturu, která unese váš objem i za tři roky.",
    points: ["Obousměrná integrace s ERP", "B2B portál s individuálními cenami", "Headless pro maximální výkon"],
    packageId: "enterprise",
  },
];
