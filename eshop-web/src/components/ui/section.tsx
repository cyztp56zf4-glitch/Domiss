import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  alt?: boolean;
  center?: boolean;
};

export function Section({ id, eyebrow, title, intro, children, className = "", alt, center }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={id && title ? `${id}-title` : undefined}
      className={`relative py-24 sm:py-32 ${alt ? "bg-bg-alt" : ""} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {(eyebrow || title || intro) && (
          <Reveal className={`mb-14 sm:mb-20 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
            {eyebrow && <p className="mb-4 text-sm font-semibold tracking-wide text-accent-ink">{eyebrow}</p>}
            {title && (
              <h2
                id={id ? `${id}-title` : undefined}
                className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl"
              >
                {title}
              </h2>
            )}
            {intro && <p className="text-pretty mt-6 text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
