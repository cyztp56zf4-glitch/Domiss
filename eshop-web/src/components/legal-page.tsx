import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <h1 className="text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h1>
      <p className="mt-4 text-sm text-muted">Platné od: {updated}</p>
      <div className="mt-6 rounded-2xl bg-accent-soft px-5 py-4 text-sm leading-relaxed text-accent-ink">
        Toto je šablona. Místa označená <mark className="rounded bg-accent/15 px-1">[doplň]</mark> doplňte a celý text si
        před zveřejněním nechte zkontrolovat advokátem.
      </div>
      <div className="prose-legal mt-10">{children}</div>
    </article>
  );
}

/** Zvýrazněné místo k doplnění */
export function D({ children = "doplň" }: { children?: ReactNode }) {
  return <mark>[{children}]</mark>;
}
