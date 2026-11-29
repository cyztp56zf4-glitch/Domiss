import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { industries } from "@/data/industries";
import { IndustryIcon } from "../ui/industry-icon";
import { Reveal } from "../ui/reveal";
import { Section } from "../ui/section";

export function Industries() {
  return (
    <Section
      id="obory"
      alt
      eyebrow="Obory"
      title="Rozumíme tomu, co prodáváte."
      intro="Módní e-shop potřebuje jiné funkce než velkoobchod se stavebninami. Podívejte se, co umíme ve vašem oboru."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((ind, i) => (
          <Reveal as="li" key={ind.slug} delay={(i % 4) * 0.06} className="h-full">
              <Link
                href={`/obory/${ind.slug}`}
                className="group relative flex h-full flex-col rounded-[1.75rem] bg-card p-7 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.3)]"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-bg-alt text-fg transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                  <IndustryIcon name={ind.icon} className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-7 text-lg font-semibold tracking-tight">{ind.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{ind.short}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-accent-ink">
                  Co e-shop umí
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
        ))}
      </ul>
    </Section>
  );
}
