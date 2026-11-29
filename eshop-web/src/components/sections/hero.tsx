import { Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "../ui/button";
import { DeviceMockup } from "./device-mockup";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40" aria-labelledby="hero-title">
      {/* jemná záře v pozadí */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[30%] -z-10 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] opacity-90"
      />
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <p className="animate-rise text-sm font-semibold tracking-wide text-accent-ink">{siteConfig.tagline}</p>
        <h1
          id="hero-title"
          className="animate-rise text-balance mx-auto mt-5 max-w-5xl text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.045em] [animation-delay:80ms] sm:text-7xl md:text-8xl"
        >
          E-shop, který prodává.
          <span className="block bg-gradient-to-b from-fg/60 to-fg/45 bg-clip-text text-transparent">Ne jen vypadá.</span>
        </h1>
        <p className="animate-rise text-pretty mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:160ms] sm:text-xl">
          Navrhneme, postavíme a napojíme e-shop na všechno, co váš byznys potřebuje: platby, dopravce, fakturaci,
          Heureku i ERP. Pro živnostníky, rostoucí firmy i velké obchody.
        </p>
        <div className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-3 [animation-delay:240ms] sm:flex-row">
          <ButtonLink href="/#poptavka" size="lg" className="w-full sm:w-auto">
            Nezávazná poptávka
          </ButtonLink>
          <ButtonLink href="/#cenik" size="lg" variant="secondary" className="w-full sm:w-auto">
            Ceník
          </ButtonLink>
        </div>
        <ul className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted [animation-delay:320ms]">
          {siteConfig.heroHighlights.map((h) => (
            <li key={h} className="inline-flex items-center gap-1.5">
              <Check className="size-4 text-accent-ink" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <div className="animate-fade-up mx-auto mt-16 max-w-6xl px-3 [animation-delay:400ms] sm:mt-20 sm:px-8">
        <DeviceMockup />
      </div>
    </section>
  );
}
