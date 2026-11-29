import { ArrowRight, Building2, Check, Rocket, Store } from "lucide-react";
import { packages } from "@/config/pricing";
import { audiences } from "@/data/audience";
import { formatCZK } from "@/lib/format";
import { PrefillLink } from "../prefill-link";
import { Reveal } from "../ui/reveal";
import { Section } from "../ui/section";

const icons = [Store, Rocket, Building2];

export function Audience() {
  return (
    <Section
      id="pro-koho"
      eyebrow="Pro koho"
      title={
        <>
          Od prvního produktu
          <br className="hidden sm:block" /> po tisíce objednávek.
        </>
      }
      intro="Neprodáváme jeden e-shop všem. Rozsah, technologii i cenu volíme podle toho, kde vaše firma je – a kam míří."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {audiences.map((a, i) => {
          const Icon = icons[i];
          const pkg = packages.find((p) => p.id === a.packageId)!;
          return (
            <Reveal key={a.title} delay={i * 0.08} className="h-full">
              <article className="group flex h-full flex-col rounded-[2rem] border border-line bg-card p-8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.25)]">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-sm font-semibold text-muted">{a.title}</h3>
                <p className="mt-2 text-2xl font-semibold leading-tight tracking-tight">{a.headline}</p>
                <p className="mt-4 leading-relaxed text-muted">{a.text}</p>
                <ul className="mt-6 space-y-2.5">
                  {a.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-[15px]">
                      <Check className="mt-0.5 size-[18px] shrink-0 text-accent-ink" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-end justify-between gap-4 pt-8">
                  <p className="text-sm text-muted">
                    Balíček {pkg.name}
                    <span className="block text-lg font-semibold text-fg">
                      {pkg.id === "enterprise" ? "individuálně" : `od ${formatCZK(pkg.priceFrom)}`}
                    </span>
                  </p>
                  <PrefillLink
                    prefill={{ package: pkg.id }}
                    className="inline-flex size-11 items-center justify-center rounded-full bg-fg text-bg transition-transform duration-300 group-hover:translate-x-1"
                    aria-label={`Poptat balíček ${pkg.name}`}
                  >
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </PrefillLink>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
