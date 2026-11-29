import { ArrowRight, Check, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PrefillLink } from "@/components/prefill-link";
import { Contact } from "@/components/sections/contact";
import { buttonStyles } from "@/components/ui/button";
import { IndustryIcon } from "@/components/ui/industry-icon";
import { Reveal } from "@/components/ui/reveal";
import { packages } from "@/config/pricing";
import { getIndustry, industries } from "@/data/industries";
import { formatCZK } from "@/lib/format";
import { breadcrumbLd, serviceLd } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/obory/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  const title = `E-shop pro obor ${industry.name}`;
  return {
    title,
    description: industry.seoDescription,
    alternates: { canonical: `/obory/${industry.slug}` },
    openGraph: { title, description: industry.seoDescription, url: `/obory/${industry.slug}` },
  };
}

export default async function IndustryPage({ params }: PageProps<"/obory/[slug]">) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const pkg = packages.find((p) => p.id === industry.recommended)!;
  const others = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[50rem] w-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
        />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav aria-label="Drobečková navigace" className="animate-fade-up">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
              <li className="inline-flex items-center gap-1">
                <Link href="/" className="hover:text-fg">
                  Úvod
                </Link>
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </li>
              <li className="inline-flex items-center gap-1">
                <Link href="/#obory" className="hover:text-fg">
                  Obory
                </Link>
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </li>
              <li aria-current="page" className="text-fg">
                {industry.name}
              </li>
            </ol>
          </nav>

          <div className="mt-10 max-w-4xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-sm font-medium ring-1 ring-line">
              <IndustryIcon name={industry.icon} className="size-4 text-accent-ink" />
              Obor: {industry.name}
            </span>
            <h1 className="animate-rise text-balance mt-6 text-4xl font-semibold leading-[1.02] tracking-[-0.04em] [animation-delay:80ms] sm:text-6xl md:text-7xl">
              {industry.headline}
            </h1>
            <p className="animate-rise text-pretty mt-7 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:160ms] sm:text-xl">
              {industry.intro}
            </p>
            <div className="animate-fade-up mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <PrefillLink
                prefill={{ industry: industry.slug, package: industry.recommended }}
                className={`${buttonStyles.primary} ${buttonStyles.sizes.lg}`}
              >
                Chci e-shop pro svůj obor
              </PrefillLink>
              <Link href="/#kalkulacka" className={`${buttonStyles.secondary} ${buttonStyles.sizes.lg}`}>
                Spočítat cenu
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="funkce-title" className="bg-bg-alt py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mb-14 max-w-3xl">
            <h2 id="funkce-title" className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              Co pro vás e-shop umí.
            </h2>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industry.features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 3) * 0.06} className="h-full rounded-[1.75rem] bg-card p-7 ring-1 ring-line">
                  <span className="grid size-9 place-items-center rounded-full bg-accent-soft text-sm font-semibold text-accent-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.text}</p>
                </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="napojeni-title" className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 id="napojeni-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Typická napojení
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Systémy, které v tomto oboru napojujeme nejčastěji. Používáte jiné? Napojíme i ty – přes API, feed nebo konektor.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {industry.integrations.map((it) => (
                <li key={it} className="rounded-full bg-bg-alt px-4 py-2 text-sm font-medium ring-1 ring-line">
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-[#0b0b0c] p-8 text-white ring-1 ring-white/10 sm:p-10 dark:bg-[#16161a]">
              <p className="text-sm text-white/70">Doporučený balíček</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight">{pkg.name}</p>
              <p className="mt-2 text-white/70">{pkg.tagline}</p>
              <p className="mt-6 text-2xl font-semibold">
                {pkg.priceLabel ? `${pkg.priceLabel} (od ${formatCZK(pkg.priceFrom)})` : `od ${formatCZK(pkg.priceFrom)}`}
              </p>
              <ul className="mt-6 space-y-2.5">
                {pkg.features.slice(0, 5).map((f) => (
                  <li key={f} className="flex gap-2.5 text-[15px] text-white/85">
                    <Check className="mt-0.5 size-[18px] shrink-0 text-[#6aa8ff]" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/#cenik" className="mt-8 inline-flex items-center gap-1.5 font-medium text-[#6aa8ff] hover:underline">
                Porovnat všechny balíčky <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Contact defaultIndustry={industry.slug} defaultPackage={industry.recommended} />

      <section aria-labelledby="dalsi-obory-title" className="py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 id="dalsi-obory-title" className="text-2xl font-semibold tracking-tight">
            Další obory
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/obory/${o.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-bg-alt px-4 py-2.5 text-sm font-medium ring-1 ring-line transition-colors hover:bg-card"
                >
                  <IndustryIcon name={o.icon} className="size-4 text-muted" />
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd
        data={[
          serviceLd(industry),
          breadcrumbLd([
            { name: "Úvod", path: "/" },
            { name: "Obory", path: "/#obory" },
            { name: industry.name, path: `/obory/${industry.slug}` },
          ]),
        ]}
      />
    </>
  );
}
