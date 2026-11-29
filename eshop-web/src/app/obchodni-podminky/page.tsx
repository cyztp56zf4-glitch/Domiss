import type { Metadata } from "next";
import { D, LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Obchodní podmínky",
  description: `Obchodní podmínky pro tvorbu e-shopů – ${siteConfig.name}.`,
  alternates: { canonical: "/obchodni-podminky" },
};

export default function Page() {
  const c = siteConfig.contact;
  return (
    <LegalPage title="Obchodní podmínky" updated="[doplň datum]">
      <h2>1. Úvodní ustanovení</h2>
      <p>
        Tyto obchodní podmínky upravují vztahy mezi poskytovatelem <strong>{c.operator}</strong>, IČO {c.ico}, se sídlem {c.address}
        {" "}(dále jen „poskytovatel“), a objednatelem při poskytování služeb tvorby, úprav a správy e-shopů a webových stránek
        (dále jen „služby“).
      </p>
      <p>
        Objednatelem je podnikatel nebo právnická osoba jednající v rámci své podnikatelské činnosti. Vztahy se řídí zákonem
        č. 89/2012 Sb., občanský zákoník. Je-li objednatelem spotřebitel, použijí se navíc ustanovení na ochranu spotřebitele. <D>ověřit, zda služby nabízíte i spotřebitelům</D>
      </p>

      <h2>2. Uzavření smlouvy</h2>
      <p>
        Na základě poptávky připraví poskytovatel cenovou nabídku s rozsahem, cenou a harmonogramem. Smlouva je uzavřena
        písemným (i e-mailovým) potvrzením nabídky objednatelem, případně podpisem samostatné smlouvy o dílo. Ceny uvedené
        na webu a výsledky kalkulačky jsou orientační a nejsou návrhem na uzavření smlouvy.
      </p>

      <h2>3. Cena a platební podmínky</h2>
      <ul>
        <li>Cena se sjednává v nabídce. Poskytovatel <D>je / není</D> plátcem DPH.</li>
        <li>Záloha ve výši <D>50 %</D> je splatná při uzavření smlouvy, doplatek po předání díla.</li>
        <li>Při platbě na splátky se postupuje podle splátkového kalendáře uvedeného v nabídce. <D>podmínky splátek</D></li>
        <li>Faktury jsou splatné do <D>14</D> dnů. Při prodlení lze účtovat úrok z prodlení dle právních předpisů.</li>
        <li>Měsíční správa se hradí předem, vždy k <D>1.</D> dni měsíce.</li>
      </ul>

      <h2>4. Součinnost objednatele</h2>
      <p>
        Objednatel dodá podklady (texty, fotografie, produkty, přístupy) v dohodnutém termínu. Prodlení objednatele
        s dodáním podkladů prodlužuje termín plnění o stejnou dobu. Objednatel odpovídá za to, že dodané podklady neporušují
        práva třetích osob.
      </p>

      <h2>5. Předání a převzetí</h2>
      <p>
        Dílo je předáno spuštěním e-shopu nebo jeho zpřístupněním objednateli k převzetí. Objednatel má <D>5</D> pracovních
        dnů na nahlášení vad. Drobné vady nebránící užívání nejsou důvodem k odmítnutí převzetí.
      </p>

      <h2>6. Autorská práva a vlastnictví</h2>
      <p>
        Úplným zaplacením ceny získává objednatel výhradní, časově a územně neomezenou licenci k užití díla. Účty (Shopify,
        doména, platební brána) jsou zakládány na objednatele a jsou jeho vlastnictvím. Licence k šablonám a aplikacím třetích
        stran se řídí podmínkami jejich poskytovatelů. Poskytovatel je oprávněn uvést dílo ve svém portfoliu, pokud se strany
        nedohodnou jinak.
      </p>

      <h2>7. Odpovědnost</h2>
      <p>
        Poskytovatel neodpovídá za výpadky a změny služeb třetích stran (hosting, Shopify, platební brány, dopravci) ani za obchodní
        výsledky e-shopu. Celková náhrada škody je omezena výší ceny díla. <D>ověřit s advokátem</D>
      </p>

      <h2>8. Správa a rozvoj</h2>
      <p>
        Smlouva o správě se uzavírá na dobu neurčitou s výpovědní lhůtou <D>1 měsíc</D>. Rozsah správy je uveden v nabídce.
        Práce nad rámec sjednaného rozsahu se účtují hodinovou sazbou <D>sazba</D> Kč.
      </p>

      <h2>9. Závěrečná ustanovení</h2>
      <p>
        Poskytovatel může tyto podmínky měnit; pro uzavřené smlouvy platí znění účinné v den jejich uzavření. Spory se řeší
        přednostně dohodou, jinak u věcně a místně příslušného soudu České republiky.
      </p>
      <p>
        Kontakt: {c.email}, {c.phone}.
      </p>
    </LegalPage>
  );
}
