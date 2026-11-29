import { Plus } from "lucide-react";
import Link from "next/link";
import { faq } from "@/data/faq";
import { Reveal } from "../ui/reveal";
import { Section } from "../ui/section";

export function Faq() {
  return (
    <Section id="faq" eyebrow="Časté otázky" title="Na co se ptáte nejčastěji.">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="text-lg leading-relaxed text-muted">
            Nenašli jste odpověď? Napište nám nebo zavolejte. Na konzultaci zdarma probereme všechno, co potřebujete vědět.
          </p>
          <Link href="/#poptavka" className="mt-6 inline-flex font-medium text-accent-ink underline-offset-4 hover:underline">
            Položit vlastní otázku →
          </Link>
        </Reveal>
        <div className="lg:col-span-8">
          <ul className="divide-y divide-line border-y border-line">
            {faq.map((item) => (
              <li key={item.question}>
                <details className="group">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left text-lg font-medium tracking-tight sm:text-xl">
                    {item.question}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-bg-alt transition-transform duration-300 group-open:rotate-45">
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="text-pretty -mt-1 pb-7 pr-12 leading-relaxed text-muted">{item.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
