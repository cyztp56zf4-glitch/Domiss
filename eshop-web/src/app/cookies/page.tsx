import type { Metadata } from "next";
import { CookieSettingsButton } from "@/components/cookie-bar";
import { D, LegalPage } from "@/components/legal-page";
import { buttonStyles } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Cookies",
  description: `Jaké cookies a podobné technologie používá web ${siteConfig.name}.`,
  alternates: { canonical: "/cookies" },
};

export default function Page() {
  return (
    <LegalPage title="Zásady používání cookies" updated="[doplň datum]">
      <p>
        Cookies jsou malé soubory, které web ukládá do vašeho prohlížeče. Podobně funguje i úložiště prohlížeče (localStorage).
        Na tomto webu je používáme takto:
      </p>

      <h2>Nezbytné</h2>
      <p>Bez nich web nefunguje správně. Nevyžadují souhlas.</p>
      <ul>
        <li>
          <strong>cookie-consent</strong> (localStorage) – uložení vaší volby v cookie liště, trvale do smazání.
        </li>
        <li>
          <strong>theme</strong> (localStorage) – zapamatování světlého / tmavého režimu, trvale do smazání.
        </li>
      </ul>

      <h2>Analytické</h2>
      <p>
        Pomáhají nám pochopit, jak web používáte, abychom ho mohli zlepšovat. Používáme je pouze s vaším souhlasem.
        V tuto chvíli web žádné analytické nástroje nepoužívá. <D>doplnit např. Google Analytics 4, název cookies a dobu uložení</D>
      </p>

      <h2>Marketingové</h2>
      <p>
        Slouží k měření a cílení reklamy. Používáme je pouze s vaším souhlasem. V tuto chvíli web žádné marketingové nástroje
        nepoužívá. <D>doplnit např. Meta Pixel, Google Ads, Sklik</D>
      </p>

      <h2>Jak souhlas změnit</h2>
      <p>Svou volbu můžete kdykoli změnit:</p>
      <p>
        <CookieSettingsButton className={`${buttonStyles.secondary} ${buttonStyles.sizes.md} mt-2`} />
      </p>
      <p>Cookies můžete také smazat nebo zablokovat v nastavení svého prohlížeče.</p>
    </LegalPage>
  );
}
