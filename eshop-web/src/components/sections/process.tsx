import { processSteps } from "@/data/process";
import { Reveal } from "../ui/reveal";
import { Section } from "../ui/section";

export function Process() {
  return (
    <Section
      id="postup"
      alt
      eyebrow="Jak to probíhá"
      title="Pět kroků od nápadu k první objednávce."
      intro="Víte, co se děje, kdy a kolik to stojí. Bez technického žargonu a bez nekonečných projektů."
    >
      <div className="relative">
      <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent md:block" />
      <ol className="relative grid gap-4 md:grid-cols-5 md:gap-5">
        {processSteps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.08} className="relative flex gap-5 md:flex-col md:gap-0">
              <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-fg text-lg font-semibold text-bg">
                {i + 1}
              </span>
              <div className="md:mt-7">
                <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-1 text-sm font-medium text-accent-ink">{s.duration}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
        ))}
      </ol>
      </div>
    </Section>
  );
}
