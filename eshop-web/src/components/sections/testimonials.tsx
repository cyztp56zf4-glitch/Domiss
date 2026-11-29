import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "../ui/reveal";
import { Section } from "../ui/section";

/** Sekce se zobrazí, až v src/data/testimonials.ts bude alespoň jedna recenze */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <Section id="recenze" alt eyebrow="Recenze" title="Co říkají klienti." center>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={`${t.name}-${i}`} delay={(i % 3) * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-[1.75rem] border border-line bg-card p-8">
                {t.rating && (
                  <div className="flex gap-0.5" aria-label={`Hodnocení ${t.rating} z 5`}>
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className={`size-4 ${k < t.rating! ? "fill-current text-accent-ink" : "text-line"}`} aria-hidden="true" />
                    ))}
                  </div>
                )}
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed">„{t.text}“</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  {(t.role || t.company) && (
                    <span className="block text-muted">
                      {[t.role, t.company].filter(Boolean).join(", ")}
                    </span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
        ))}
      </ul>
    </Section>
  );
}
