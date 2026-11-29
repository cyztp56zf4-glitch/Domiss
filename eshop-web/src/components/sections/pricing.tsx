"use client";

import { motion } from "framer-motion";
import { Check, Wrench } from "lucide-react";
import { useState } from "react";
import { installments, maintenance, monthlyInstallment, packages, vatNote } from "@/config/pricing";
import { formatCZK } from "@/lib/format";
import { PrefillLink } from "../prefill-link";
import { buttonStyles } from "../ui/button";
import { Reveal } from "../ui/reveal";

type Mode = "once" | "monthly";

function PriceToggle({ mode, setMode }: { mode: Mode; setMode: (m: Mode) => void }) {
  const opts: { id: Mode; label: string }[] = [
    { id: "once", label: "Jednorázově" },
    { id: "monthly", label: "Na splátky" },
  ];
  return (
    <div role="radiogroup" aria-label="Způsob platby" className="relative inline-flex rounded-full bg-fg/[0.06] p-1">
      {opts.map((o) => {
        const active = mode === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setMode(o.id)}
            className={`relative z-10 h-10 rounded-full px-5 text-sm font-medium transition-colors ${active ? "text-fg" : "text-muted hover:text-fg"}`}
          >
            {active && (
              <motion.span
                layoutId="price-toggle"
                className="absolute inset-0 -z-10 rounded-full bg-card shadow-sm ring-1 ring-line"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Pricing() {
  const [mode, setMode] = useState<Mode>("once");
  const monthly = mode === "monthly" && installments.enabled;

  return (
    <section id="cenik" aria-labelledby="cenik-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="mb-4 text-sm font-semibold tracking-wide text-accent-ink">Ceník</p>
          <h2 id="cenik-title" className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            Jasné ceny. Žádná překvapení.
          </h2>
          <p className="text-pretty mt-6 text-lg leading-relaxed text-muted sm:text-xl">
            Vyberte si výchozí bod. Přesnou cenu dostanete po konzultaci – pevnou a písemně, ještě než začneme.
          </p>
          {installments.enabled && (
            <div className="mt-8">
              <PriceToggle mode={mode} setMode={setMode} />
            </div>
          )}
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {packages.map((p, i) => {
            const hl = p.highlighted;
            return (
              <Reveal key={p.id} delay={i * 0.08} className="h-full">
                <article
                  className={`relative flex h-full flex-col rounded-[2rem] p-8 sm:p-9 ${
                    hl
                      ? "bg-[#0b0b0c] text-white shadow-[0_40px_80px_-30px_rgb(0_98_209/0.45)] ring-1 ring-white/10 dark:bg-[#16161a]"
                      : "border border-line bg-card"
                  }`}
                  aria-labelledby={`pkg-${p.id}`}
                >
                  {p.badge && (
                    <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                      {p.badge}
                    </span>
                  )}
                  <h3 id={`pkg-${p.id}`} className="text-2xl font-semibold tracking-tight">
                    {p.name}
                  </h3>
                  <p className={`mt-2 min-h-12 text-[15px] leading-relaxed ${hl ? "text-white/70" : "text-muted"}`}>{p.tagline}</p>

                  <div className="mt-7 min-h-[5.5rem]">
                    {p.priceLabel ? (
                      <>
                        <p className="text-4xl font-semibold tracking-tight">{p.priceLabel}</p>
                        <p className={`mt-1 text-sm ${hl ? "text-white/70" : "text-muted"}`}>
                          obvykle od {formatCZK(p.priceFrom)}
                          {monthly && ` · splátky od ${formatCZK(monthlyInstallment(p.priceFrom))}/měs.`}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className={`text-sm ${hl ? "text-white/70" : "text-muted"}`}>od</p>
                        <motion.p
                          key={mode}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-4xl font-semibold tracking-tight sm:text-[2.75rem]"
                        >
                          {monthly ? formatCZK(monthlyInstallment(p.priceFrom)) : formatCZK(p.priceFrom)}
                          {monthly && <span className={`text-base font-normal ${hl ? "text-white/70" : "text-muted"}`}> /měs.</span>}
                        </motion.p>
                        <p className={`mt-1 text-sm ${hl ? "text-white/70" : "text-muted"}`}>
                          {monthly ? `${installments.months} splátek · celkem ${formatCZK(monthlyInstallment(p.priceFrom) * installments.months)}` : p.delivery}
                        </p>
                      </>
                    )}
                  </div>

                  <ul className="mt-7 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[15px] leading-snug">
                        <Check className={`mt-0.5 size-[18px] shrink-0 ${hl ? "text-[#6aa8ff]" : "text-accent-ink"}`} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-9">
                    <PrefillLink
                      prefill={{ package: p.id }}
                      className={`${hl ? buttonStyles.primary : buttonStyles.secondary} ${buttonStyles.sizes.md} w-full`}
                    >
                      {p.cta}
                    </PrefillLink>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-5">
          <article className="grid gap-8 rounded-[2rem] border border-line bg-bg-alt p-8 sm:p-9 lg:grid-cols-[1fr_1.35fr_auto] lg:items-center lg:gap-10">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-card ring-1 ring-line">
                  <Wrench className="size-5 text-accent-ink" aria-hidden="true" />
                </span>
                <h3 className="text-2xl font-semibold tracking-tight">{maintenance.name}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{maintenance.tagline}</p>
            </div>
            <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {maintenance.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-[15px]">
                  <Check className="mt-0.5 size-[18px] shrink-0 text-accent-ink" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex shrink-0 flex-col gap-3 lg:items-end">
              <p className="text-3xl font-semibold tracking-tight">
                <span className="text-base font-normal text-muted">od </span>
                {formatCZK(maintenance.priceFrom)}
                <span className="text-base font-normal text-muted">/{maintenance.period}</span>
              </p>
              <PrefillLink prefill={{ package: "sprava" }} className={`${buttonStyles.secondary} ${buttonStyles.sizes.md}`}>
                Mám zájem o správu
              </PrefillLink>
            </div>
          </article>
        </Reveal>

        <p className="mt-6 text-center text-sm text-muted">
          {vatNote} {monthly && installments.note}
        </p>
      </div>
    </section>
  );
}
