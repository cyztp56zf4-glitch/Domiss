import { CreditCard, Gauge, KeyRound, Scale, Smartphone, Truck } from "lucide-react";
import { Reveal } from "../ui/reveal";
import { Section } from "../ui/section";

const items = [
  {
    icon: Smartphone,
    title: "Mobil na prvním místě",
    text: "Většina nákupů dnes probíhá v telefonu. Každý e-shop navrhujeme nejdřív pro mobil a pak teprve pro velkou obrazovku.",
    wide: true,
  },
  {
    icon: Gauge,
    title: "Rychlost, kterou ocení Google",
    text: "Optimalizované obrázky, čistý kód a hlídané Core Web Vitals. Rychlý e-shop prodává víc a lépe se umisťuje.",
  },
  {
    icon: CreditCard,
    title: "České platby",
    text: "Karty, Apple Pay, Google Pay, bankovní tlačítka i dobírka přes GoPay, Comgate nebo Stripe.",
  },
  {
    icon: Truck,
    title: "Dopravci napojení",
    text: "Zásilkovna, PPL, DPD, Balíkovna. Výdejní místa na mapě a štítky jedním kliknutím.",
  },
  {
    icon: Scale,
    title: "Právně v pořádku",
    text: "Obchodní podmínky, reklamační řád, GDPR a cookie lišta podle aktuální legislativy.",
  },
  {
    icon: KeyRound,
    title: "Patří vám",
    text: "Účty, doména, data i obsah jsou vaše. Žádné uzamčení u dodavatele, žádné výpovědní lhůty.",
    wide: true,
  },
];

export function Included() {
  return (
    <Section
      id="v-cene"
      alt
      eyebrow="V ceně každého e-shopu"
      title="Základy, na kterých se neušetří."
      intro="Ať objednáte Start, nebo Enterprise, tohle dostanete vždy. Protože e-shop, který je pomalý nebo právně děravý, nevydělá ani korunu."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={(i % 4) * 0.06} className={it.wide ? "lg:col-span-2" : ""}>
            <div className="flex h-full flex-col rounded-[1.75rem] bg-card p-7 ring-1 ring-line">
              <it.icon className="size-7 text-accent-ink" aria-hidden="true" strokeWidth={1.75} />
              <h3 className="mt-8 text-xl font-semibold tracking-tight">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
