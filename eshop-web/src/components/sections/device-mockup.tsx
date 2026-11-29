"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Animovaný mockup e-shopu na notebooku a mobilu – čisté CSS, žádné obrázky.
 * Všechny rozměry jsou v jednotkách cqw (procenta šířky kontejneru), takže se mockup
 * škáluje od mobilu po velké monitory.
 */

const products = [
  { name: "Lněná košile", price: "1 290 Kč", tint: "#efe6dc", shape: "shirt" },
  { name: "Sluchátka Air", price: "2 490 Kč", tint: "#e2ebf6", shape: "ring" },
  { name: "Pleťové sérum", price: "890 Kč", tint: "#e6efe1", shape: "bottle" },
  { name: "Batoh Urban", price: "3 190 Kč", tint: "#f3e3e6", shape: "bag" },
] as const;

const STEP_MS = 1500;
const STEPS = 5;

function ProductShape({ shape }: { shape: (typeof products)[number]["shape"] }) {
  switch (shape) {
    case "shirt":
      return (
        <div className="relative h-[62%] w-[52%]">
          <div className="absolute inset-x-[14%] bottom-0 top-[10%] rounded-[0.6cqw] bg-gradient-to-b from-[#d9c6ad] to-[#c3a988]" />
          <div className="absolute left-0 top-[10%] h-[34%] w-[34%] -rotate-[28deg] rounded-[0.5cqw] bg-[#d3bea2]" />
          <div className="absolute right-0 top-[10%] h-[34%] w-[34%] rotate-[28deg] rounded-[0.5cqw] bg-[#d3bea2]" />
          <div className="absolute left-1/2 top-[8%] h-[16%] w-[26%] -translate-x-1/2 rounded-b-full bg-[#efe6dc]" />
        </div>
      );
    case "ring":
      return (
        <div className="relative size-[56%]">
          <div className="absolute inset-[6%] rounded-full border-[0.9cqw] border-[#2b3a55] border-b-transparent" />
          <div className="absolute bottom-[8%] left-0 h-[42%] w-[28%] rounded-[0.8cqw] bg-gradient-to-b from-[#3b4d6e] to-[#22304a]" />
          <div className="absolute bottom-[8%] right-0 h-[42%] w-[28%] rounded-[0.8cqw] bg-gradient-to-b from-[#3b4d6e] to-[#22304a]" />
        </div>
      );
    case "bottle":
      return (
        <div className="relative flex h-[66%] w-[26%] flex-col items-center">
          <div className="h-[16%] w-[46%] rounded-t-[0.3cqw] bg-[#3f5a3a]" />
          <div className="w-full flex-1 rounded-[0.7cqw] bg-gradient-to-b from-[#9fbf8f] to-[#6f9862] shadow-[inset_0.4cqw_0_0_rgb(255_255_255/0.35)]">
            <div className="mx-auto mt-[40%] h-[22%] w-[70%] rounded-[0.2cqw] bg-white/70" />
          </div>
        </div>
      );
    case "bag":
      return (
        <div className="relative flex h-[62%] w-[46%] flex-col items-center">
          <div className="h-[22%] w-[50%] rounded-t-full border-[0.45cqw] border-b-0 border-[#9b4a58]" />
          <div className="w-full flex-1 rounded-[0.9cqw] bg-gradient-to-b from-[#d27b89] to-[#b3586a]">
            <div className="mx-auto mt-[22%] h-[14%] w-[60%] rounded-[0.3cqw] bg-black/10" />
          </div>
        </div>
      );
  }
}

function BagIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </svg>
  );
}

function Cursor() {
  return (
    <svg viewBox="0 0 24 24" className="size-[2.2cqw] drop-shadow-[0_0.2cqw_0.3cqw_rgb(0_0_0/0.35)]">
      <path d="M5 3l14 8-6.2 1.6L10 19z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function DeviceMockup() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(3);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setTick((t) => t + 1), STEP_MS);
    return () => window.clearInterval(id);
  }, [reduce]);

  const step = tick % STEPS; // 0 klid · 1 kurzor najíždí · 2 přidáno · 3 objednávka · 4 doznění
  const cycle = Math.floor(tick / STEPS);
  const cartCount = 2 + (step >= 2 ? 1 : 0);
  const orderNo = 1047 + cycle;
  const bars = [38, 52, 44, 66, 58, 74, 62 + (cycle % 3) * 8, step >= 3 ? 88 : 70];

  return (
    <div
      role="img"
      aria-label="Ukázka e-shopu na notebooku a mobilu: zákazník přidá produkt do košíku a dorazí nová objednávka."
      className="relative mx-auto w-full max-w-5xl select-none [container-type:inline-size]"
    >
      <div aria-hidden="true" className="relative pb-[4cqw] pr-[6cqw]">
        {/* ---------- NOTEBOOK ---------- */}
        <div className="relative mx-auto w-[86cqw]">
          <div className="rounded-t-[2cqw] bg-[#1c1c1e] p-[1cqw] shadow-[0_4cqw_8cqw_-3cqw_rgb(0_0_0/0.35)] ring-1 ring-white/10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[0.8cqw] bg-white text-[#1d1d1f]">
              {/* lišta prohlížeče */}
              <div className="flex h-[3.4cqw] items-center gap-[0.6cqw] border-b border-black/5 bg-[#f6f6f7] px-[1.4cqw]">
                <span className="size-[0.8cqw] rounded-full bg-[#ff5f57]" />
                <span className="size-[0.8cqw] rounded-full bg-[#febc2e]" />
                <span className="size-[0.8cqw] rounded-full bg-[#28c840]" />
                <div className="mx-auto flex h-[1.9cqw] w-[30%] items-center justify-center gap-[0.5cqw] rounded-[0.5cqw] bg-white text-[1cqw] text-[#555] shadow-sm">
                  <svg viewBox="0 0 24 24" className="size-[0.9cqw]" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  vase-znacka.cz
                </div>
              </div>

              {/* hlavička obchodu */}
              <div className="flex h-[4.6cqw] items-center justify-between px-[3cqw]">
                <span className="text-[1.5cqw] font-bold tracking-[0.18em]">VAŠE ZNAČKA</span>
                <div className="hidden items-center gap-[2.2cqw] text-[1.05cqw] text-[#444] sm:flex">
                  <span>Novinky</span>
                  <span>Oblečení</span>
                  <span>Doplňky</span>
                  <span>Výprodej</span>
                </div>
                <div className="relative">
                  <BagIcon className="size-[2cqw]" />
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    className="absolute -right-[0.8cqw] -top-[0.6cqw] grid size-[1.6cqw] place-items-center rounded-full bg-[#0062d1] text-[0.95cqw] font-semibold text-white"
                  >
                    {cartCount}
                  </motion.span>
                </div>
              </div>

              {/* banner */}
              <div className="mx-[3cqw] flex h-[17cqw] items-center overflow-hidden rounded-[1.2cqw] bg-gradient-to-br from-[#f4efe9] via-[#efe7dd] to-[#e6dccf]">
                <div className="w-[48%] pl-[3.4cqw]">
                  <p className="text-[0.95cqw] font-semibold uppercase tracking-[0.2em] text-[#8a6d4f]">Nová kolekce</p>
                  <p className="mt-[0.6cqw] text-[2.6cqw] font-semibold leading-[1.05] tracking-tight">Léto, které se nosí.</p>
                  <span className="mt-[1.4cqw] inline-block rounded-full bg-[#1d1d1f] px-[1.6cqw] py-[0.65cqw] text-[1cqw] font-medium text-white">
                    Nakupovat
                  </span>
                </div>
                <div className="relative h-full flex-1">
                  <motion.div
                    animate={reduce ? undefined : { y: [0, -6, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute right-[14%] top-[12%] size-[12cqw] rounded-full bg-gradient-to-br from-[#d7b48f] to-[#b98a5e]"
                  />
                  <div className="absolute bottom-[10%] right-[38%] size-[6cqw] rounded-[1.4cqw] bg-gradient-to-br from-[#fff] to-[#eadfd2] shadow-lg" />
                </div>
              </div>

              {/* produkty */}
              <div className="grid grid-cols-4 gap-[1.6cqw] px-[3cqw] pt-[2cqw]">
                {products.map((p, i) => {
                  const target = i === 1;
                  const added = target && step >= 2;
                  return (
                    <div key={p.name} className="relative">
                      <div className="grid aspect-[4/3.3] place-items-center rounded-[1cqw]" style={{ backgroundColor: p.tint }}>
                        <ProductShape shape={p.shape} />
                      </div>
                      <p className="mt-[0.7cqw] truncate text-[1.05cqw] font-medium">{p.name}</p>
                      <div className="mt-[0.3cqw] flex items-center justify-between">
                        <span className="text-[1.05cqw] text-[#333]">{p.price}</span>
                        <motion.span
                          animate={{
                            backgroundColor: added ? "#157a3e" : target && step === 1 ? "#0051ad" : "#0062d1",
                            scale: target && step === 2 ? [1, 0.9, 1] : 1,
                          }}
                          transition={{ duration: 0.3 }}
                          className="rounded-full px-[0.9cqw] py-[0.35cqw] text-[0.85cqw] font-medium text-white"
                        >
                          {added ? "✓ V košíku" : "Do košíku"}
                        </motion.span>
                      </div>
                      {target && (
                        <motion.div
                          className="pointer-events-none absolute bottom-[-0.6cqw] right-[0.4cqw] z-10"
                          animate={
                            step === 0 || step === 4
                              ? { x: "-9cqw", y: "-12cqw", opacity: 0 }
                              : { x: 0, y: 0, opacity: 1, scale: step === 2 ? [1, 0.85, 1] : 1 }
                          }
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Cursor />
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {/* spodek notebooku */}
          <div className="relative mx-[-5cqw] h-[1.6cqw] rounded-b-[1.4cqw] bg-gradient-to-b from-[#d8d8dc] to-[#a9a9ae] dark:from-[#4a4a4f] dark:to-[#2a2a2e]">
            <div className="absolute left-1/2 top-0 h-[0.6cqw] w-[14cqw] -translate-x-1/2 rounded-b-[0.8cqw] bg-black/15" />
          </div>
        </div>

        {/* ---------- MOBIL ---------- */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 right-0 w-[22cqw]"
        >
          <div className="rounded-[3.6cqw] bg-[#1c1c1e] p-[0.7cqw] shadow-[0_3cqw_6cqw_-2cqw_rgb(0_0_0/0.45)] ring-1 ring-white/10">
            <div className="relative aspect-[9/19] overflow-hidden rounded-[3cqw] bg-white text-[#1d1d1f]">
              <div className="absolute left-1/2 top-[1.1cqw] z-10 h-[1.6cqw] w-[6.5cqw] -translate-x-1/2 rounded-full bg-black" />
              <div className="flex items-center justify-between px-[2cqw] pt-[4.4cqw] text-[1cqw]">
                <span className="font-bold tracking-[0.14em]">VAŠE ZNAČKA</span>
                <BagIcon className="size-[1.6cqw]" />
              </div>
              <div className="mx-[1.6cqw] mt-[1.4cqw] grid aspect-square place-items-center rounded-[1.6cqw] bg-[#e2ebf6]">
                <div className="grid size-full place-items-center">
                  <ProductShape shape="ring" />
                </div>
              </div>
              <div className="px-[2cqw] pt-[1.4cqw]">
                <p className="text-[1.35cqw] font-semibold leading-tight">Sluchátka Air</p>
                <p className="mt-[0.3cqw] text-[1.05cqw] text-[#555]">Bezdrátová · 40 h výdrž</p>
                <div className="mt-[0.8cqw] flex gap-[0.6cqw]">
                  {["#2b3a55", "#d9d9de", "#b3586a"].map((c, i) => (
                    <span key={c} className={`size-[1.5cqw] rounded-full ${i === 0 ? "ring-[0.25cqw] ring-[#0062d1] ring-offset-[0.2cqw]" : ""}`} style={{ backgroundColor: c }} />
                  ))}
                </div>
                <p className="mt-[1cqw] text-[1.6cqw] font-semibold">2 490 Kč</p>
              </div>
              <div className="absolute inset-x-[1.6cqw] bottom-[2.4cqw] space-y-[0.7cqw]">
                <motion.div
                  animate={{ backgroundColor: step >= 3 ? "#157a3e" : "#000000", scale: step === 2 ? [1, 0.95, 1] : 1 }}
                  transition={{ duration: 0.35 }}
                  className="flex h-[3.4cqw] items-center justify-center rounded-[1cqw] text-[1.15cqw] font-semibold text-white"
                >
                  {step >= 3 ? "✓ Zaplaceno" : "Zaplatit kartou"}
                </motion.div>
                <div className="flex h-[3.4cqw] items-center justify-center rounded-[1cqw] bg-[#0062d1] text-[1.15cqw] font-semibold text-white">
                  Do košíku
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ---------- PLOVOUCÍ KARTY ---------- */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              key={orderNo}
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-[6cqw] flex w-[30cqw] items-center gap-[1.4cqw] rounded-[1.8cqw] border border-black/5 bg-white/90 p-[1.4cqw] text-[#1d1d1f] shadow-[0_2cqw_4cqw_-1.5cqw_rgb(0_0_0/0.3)] backdrop-blur-xl sm:w-[26cqw]"
            >
              <span className="grid size-[3.6cqw] shrink-0 place-items-center rounded-[1cqw] bg-[#157a3e] text-white">
                <BagIcon className="size-[2cqw]" />
              </span>
              <span className="min-w-0">
                <span className="block text-[1.5cqw] font-semibold leading-tight sm:text-[1.25cqw]">Nová objednávka #{orderNo}</span>
                <span className="block text-[1.35cqw] text-[#555] sm:text-[1.1cqw]">2 490 Kč · Zásilkovna · zaplaceno</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-[8cqw] left-0 hidden w-[20cqw] rounded-[1.8cqw] border border-black/5 bg-white/90 p-[1.6cqw] text-[#1d1d1f] shadow-[0_2cqw_4cqw_-1.5cqw_rgb(0_0_0/0.3)] backdrop-blur-xl sm:block"
        >
          <p className="text-[1.05cqw] text-[#555]">Objednávky tento týden</p>
          <div className="mt-[1.2cqw] flex h-[6cqw] items-end gap-[0.6cqw]">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className={`flex-1 rounded-[0.4cqw] ${i === bars.length - 1 ? "bg-[#0062d1]" : "bg-[#0062d1]/25"}`}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
