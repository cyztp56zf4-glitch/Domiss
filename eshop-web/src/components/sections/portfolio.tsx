import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "../ui/reveal";
import { Section } from "../ui/section";
import { ShopPreview } from "./shop-preview";

export function Portfolio() {
  const hasReferences = portfolio.some((p) => p.kind === "reference");
  return (
    <Section
      id="portfolio"
      eyebrow="Portfolio"
      title="Takhle může vypadat váš e-shop."
      intro={
        hasReferences
          ? "Vybrané projekty a koncepty. U každého uvádíme, co jsme řešili."
          : "Ukázkové koncepty, na kterých předvádíme, jak pracujeme s designem a funkcemi pro různé obory. Nejde o skutečné klienty."
      }
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.map((p, i) => {
          const content = (
            <>
              <div className="relative overflow-hidden">
                {p.image ? (
                  <Image src={p.image} alt={`${p.name} – náhled e-shopu`} width={800} height={600} className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <ShopPreview item={p} />
                )}
                <span
                  className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md ${
                    p.kind === "ukazka" ? "bg-black/70 text-white" : "bg-accent text-white"
                  }`}
                >
                  {p.kind === "ukazka" ? "Ukázkový projekt" : "Reference"}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-sm text-muted">
                  {p.industry} · {p.packageName}
                </p>
                <h3 className="mt-1 flex items-center gap-1 text-xl font-semibold tracking-tight">
                  {p.client ?? p.name}
                  {p.url && <ArrowUpRight className="size-4 text-muted" aria-hidden="true" />}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.description}</p>
                {p.results && p.results.length > 0 && (
                  <dl className="mt-5 grid grid-cols-2 gap-3">
                    {p.results.map((r) => (
                      <div key={r.label}>
                        <dt className="text-xs text-muted">{r.label}</dt>
                        <dd className="text-lg font-semibold">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                  {p.highlights.map((h) => (
                    <li key={h} className="rounded-full bg-bg-alt px-3 py-1 text-xs font-medium text-muted ring-1 ring-line">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          );
          const cls =
            "group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.3)]";
          return (
            <Reveal as="li" key={p.name} delay={(i % 3) * 0.08} className="h-full">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className={cls}>
                    {content}
                  </a>
                ) : (
                  <article className={cls}>{content}</article>
                )}
              </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
