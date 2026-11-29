"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Check, Send } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  calculatePrice,
  calculator,
  isIncluded,
  packages,
  vatNote,
  type CompanyTypeId,
  type FeatureId,
  type ProductTierId,
} from "@/config/pricing";
import { formatCZK } from "@/lib/format";
import { PrefillLink } from "../prefill-link";
import { buttonStyles } from "../ui/button";
import { Reveal } from "../ui/reveal";

function AnimatedPrice({ value }: { value: number }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => formatCZK(Math.round(v / 10) * 10));
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [mv, value]);
  return <motion.span>{text}</motion.span>;
}

function budgetFor(price: number) {
  if (price < 20000) return "do-20";
  if (price < 50000) return "20-50";
  if (price < 100000) return "50-100";
  if (price < 250000) return "100-250";
  return "250+";
}

export function Calculator() {
  const [type, setType] = useState<CompanyTypeId>("firma");
  const [tier, setTier] = useState<ProductTierId>("500");
  const [features, setFeatures] = useState<FeatureId[]>(["payments", "shipping", "invoicing", "feeds"]);

  const result = useMemo(() => calculatePrice(type, tier, features), [type, tier, features]);
  const recommended = packages.find((p) => p.id === result.recommended)!;

  function toggle(id: FeatureId) {
    setFeatures((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }

  const typeLabel = calculator.companyTypes.find((t) => t.id === type)!.label;
  const tierLabel = calculator.productTiers.find((t) => t.id === tier)!.label;
  const featureLabels = calculator.features.filter((f) => features.includes(f.id) || isIncluded(type, f.id)).map((f) => f.label);

  const message = [
    "Konfigurace z kalkulačky:",
    `• Typ firmy: ${typeLabel}`,
    `• Počet produktů: ${tierLabel}`,
    `• Funkce: ${featureLabels.join(", ")}`,
    `• Orientační cena: ${formatCZK(result.from)} – ${formatCZK(result.to)}`,
    "",
    "Doplňující informace: ",
  ].join("\n");

  const chip = (active: boolean) =>
    `relative rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 ${
      active ? "border-accent bg-accent-soft ring-1 ring-accent" : "border-line bg-card hover:border-fg/25"
    }`;

  return (
    <section id="kalkulacka" aria-labelledby="kalkulacka-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-14 max-w-3xl sm:mb-16">
          <p className="mb-4 text-sm font-semibold tracking-wide text-accent-ink">Kalkulačka ceny</p>
          <h2 id="kalkulacka-title" className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            Kolik bude stát váš e-shop?
          </h2>
          <p className="text-pretty mt-6 text-lg leading-relaxed text-muted sm:text-xl">
            Naklikejte si, co potřebujete. Orientační cenu uvidíte hned, přesnou nabídku pošleme do druhého dne.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <fieldset>
              <legend className="mb-4 text-lg font-semibold tracking-tight">1. Kdo jste?</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {calculator.companyTypes.map((t) => {
                  const active = type === t.id;
                  return (
                    <label key={t.id} className={`${chip(active)} cursor-pointer`}>
                      <input
                        type="radio"
                        name="company-type"
                        value={t.id}
                        checked={active}
                        onChange={() => setType(t.id)}
                        className="peer sr-only"
                      />
                      <span className="block font-semibold">{t.label}</span>
                      <span className="mt-1 block text-sm text-muted">{t.description}</span>
                      <span className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-ink" />
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 text-lg font-semibold tracking-tight">2. Kolik produktů budete prodávat?</legend>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {calculator.productTiers.map((t) => {
                  const active = tier === t.id;
                  return (
                    <label key={t.id} className={`${chip(active)} cursor-pointer py-3 text-center`}>
                      <input
                        type="radio"
                        name="product-tier"
                        value={t.id}
                        checked={active}
                        onChange={() => setTier(t.id)}
                        className="peer sr-only"
                      />
                      <span className="block text-[15px] font-semibold">{t.label}</span>
                      <span className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-ink" />
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-4 text-lg font-semibold tracking-tight">3. Co má e-shop umět?</legend>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {calculator.features.map((f) => {
                  const included = isIncluded(type, f.id);
                  const active = included || features.includes(f.id);
                  return (
                    <label key={f.id} className={`${chip(active)} flex cursor-pointer items-center gap-3 py-3 ${included ? "cursor-default" : ""}`}>
                      <input
                        type="checkbox"
                        checked={active}
                        disabled={included}
                        onChange={() => toggle(f.id)}
                        className="peer sr-only"
                      />
                      <span
                        className={`grid size-5 shrink-0 place-items-center rounded-md border transition-colors ${
                          active ? "border-accent bg-accent text-white" : "border-fg/25"
                        }`}
                      >
                        {active && <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />}
                      </span>
                      <span className="flex-1 text-[15px] leading-snug">{f.label}</span>
                      <span className="shrink-0 text-xs text-muted">
                        {included ? "v ceně" : f.price > 0 ? `+${formatCZK(f.price)}` : "hint" in f ? f.hint : ""}
                      </span>
                      <span className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-ink" />
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 overflow-hidden rounded-[2rem] bg-[#0b0b0c] p-8 text-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)] ring-1 ring-white/10 sm:p-10 dark:bg-[#16161a]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(0_98_209/0.55),transparent)]"
              />
              <p className="relative text-sm text-white/70">Orientační cena</p>
              <p className="relative mt-2 text-4xl font-semibold tracking-tight sm:text-5xl" aria-live="polite">
                <AnimatedPrice value={result.from} />
              </p>
              <p className="relative mt-2 text-white/70">
                až <AnimatedPrice value={result.to} /> podle rozsahu
              </p>

              <div className="relative mt-8 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                <p className="text-sm text-white/70">Doporučený balíček</p>
                <p className="mt-1 text-2xl font-semibold">{recommended.name}</p>
                <p className="mt-1 text-sm text-white/70">{recommended.tagline}</p>
              </div>

              <ul className="relative mt-6 space-y-2 text-sm text-white/80">
                <li className="flex justify-between gap-4">
                  <span className="text-white/60">Typ</span>
                  <span className="text-right">{typeLabel}</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="text-white/60">Produkty</span>
                  <span>{tierLabel}</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="text-white/60">Funkce</span>
                  <span>{featureLabels.length} vybraných</span>
                </li>
              </ul>

              <PrefillLink
                prefill={{ package: result.recommended, budget: budgetFor(result.from), message }}
                className={`${buttonStyles.primary} ${buttonStyles.sizes.lg} relative mt-8 w-full text-center`}
              >
                <Send className="size-4" aria-hidden="true" />
                Poslat poptávku s touto konfigurací
              </PrefillLink>
              <p className="relative mt-4 text-center text-xs text-white/60">
                Cena je orientační a nezávazná. {vatNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
