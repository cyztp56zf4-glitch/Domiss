import type { Metadata } from "next";
import { D, LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Ochrana osobních údajů",
  description: `Jak ${siteConfig.name} zpracovává osobní údaje z poptávkového formuláře.`,
  alternates: { canonical: "/ochrana-osobnich-udaju" },
};

export default function Page() {
  const c = siteConfig.contact;
  return (
    <LegalPage title="Ochrana osobních údajů" updated="[doplň datum]">
      <h2>1. Správce osobních údajů</h2>
      <p>
        Správcem osobních údajů je <strong>{c.operator}</strong>, IČO {c.ico}, se sídlem {c.address} (dále jen „správce“).
        Kontakt pro otázky ochrany osobních údajů: {c.email}, {c.phone}.
      </p>

      <h2>2. Jaké údaje zpracováváme</h2>
      <ul>
        <li>Údaje z poptávkového formuláře: jméno, firma, e-mail, telefon, zvolený balíček, obor, rozpočet a text zprávy.</li>
        <li>Údaje z komunikace, kterou s námi vedete e-mailem nebo telefonicky.</li>
        <li>Technické údaje nezbytné pro provoz webu (IP adresa, typ prohlížeče) v serverových logech.</li>
        <li>Analytické údaje – pouze pokud k tomu udělíte souhlas v cookie liště. <D>doplnit, pokud nasadíte analytiku</D></li>
      </ul>

      <h2>3. Účel a právní základ</h2>
      <ul>
        <li>
          <strong>Vyřízení poptávky a příprava nabídky</strong> – jednání o uzavření smlouvy na vaši žádost (čl. 6 odst. 1 písm. b) GDPR).
        </li>
        <li>
          <strong>Plnění smlouvy a účetnictví</strong> – plnění smlouvy a právních povinností (čl. 6 odst. 1 písm. b) a c) GDPR).
        </li>
        <li>
          <strong>Ochrana webu před zneužitím</strong> – oprávněný zájem správce (čl. 6 odst. 1 písm. f) GDPR).
        </li>
      </ul>

      <h2>4. Doba uložení</h2>
      <p>
        Údaje z poptávky uchováváme po dobu <D>2 let</D> od poslední komunikace, pokud nedojde k uzavření smlouvy. Údaje související
        se smlouvou a fakturací uchováváme po dobu stanovenou právními předpisy (zpravidla 10 let).
      </p>

      <h2>5. Příjemci a zpracovatelé</h2>
      <ul>
        <li>Vercel Inc. – hosting webu (USA, předání na základě standardních smluvních doložek / EU-US Data Privacy Framework).</li>
        <li>Resend, Inc. – doručení e-mailů z poptávkového formuláře (USA, standardní smluvní doložky).</li>
        <li>Účetní a daňový poradce. <D>doplnit</D></li>
        <li><D>další zpracovatelé, např. CRM, analytika</D></li>
      </ul>

      <h2>6. Vaše práva</h2>
      <p>
        Máte právo na přístup ke svým údajům, jejich opravu, výmaz, omezení zpracování, přenositelnost a právo vznést námitku.
        Pokud zpracování probíhá na základě souhlasu, můžete jej kdykoli odvolat. Žádost pošlete na {c.email}.
      </p>
      <p>
        Máte také právo podat stížnost u Úřadu pro ochranu osobních údajů (www.uoou.cz), Pplk. Sochora 27, 170 00 Praha 7.
      </p>

      <h2>7. Zabezpečení</h2>
      <p>
        Web je provozován výhradně přes šifrované spojení (HTTPS). K údajům mají přístup jen osoby, které je potřebují k vyřízení
        vaší poptávky.
      </p>
    </LegalPage>
  );
}
