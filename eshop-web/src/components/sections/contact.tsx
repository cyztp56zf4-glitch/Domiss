import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "../ui/reveal";
import { InquiryForm } from "./inquiry-form";

const nextSteps = [
  { title: "Ozveme se", text: `Odpovíme ${siteConfig.responseTime} a domluvíme termín konzultace.` },
  { title: "Konzultace zdarma", text: "30–60 minut online. Projdeme cíle, sortiment a rozpočet." },
  { title: "Pevná nabídka", text: "Do pár dní dostanete nabídku s cenou, rozsahem a termínem." },
];

export function Contact({ defaultIndustry, defaultPackage }: { defaultIndustry?: string; defaultPackage?: string } = {}) {
  const { contact } = siteConfig;
  return (
    <section id="poptavka" aria-labelledby="poptavka-title" className="relative overflow-hidden bg-bg-alt py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-0 size-[40rem] rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="mb-4 text-sm font-semibold tracking-wide text-accent-ink">Nezávazná poptávka</p>
          <h2 id="poptavka-title" className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">
            Pojďme postavit e‑shop, který prodává.
          </h2>
          <p className="text-pretty mt-6 text-lg leading-relaxed text-muted">
            Napište nám pár vět o svém podnikání. Žádný závazek – jen první krok k e-shopu, který si na sebe vydělá.
          </p>

          <ol className="mt-10 space-y-6">
            {nextSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-card text-sm font-semibold ring-1 ring-line">{i + 1}</span>
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="mt-0.5 text-[15px] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-8 text-[15px]">
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 hover:text-accent-ink">
              <Mail className="size-5 text-muted" aria-hidden="true" />
              {contact.email}
            </a>
            <a href={`tel:${contact.phoneHref}`} className="inline-flex items-center gap-3 hover:text-accent-ink">
              <Phone className="size-5 text-muted" aria-hidden="true" />
              {contact.phone}
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <InquiryForm defaultIndustry={defaultIndustry} defaultPackage={defaultPackage} />
        </Reveal>
      </div>
    </section>
  );
}
