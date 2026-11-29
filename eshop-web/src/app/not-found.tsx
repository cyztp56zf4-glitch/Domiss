import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="text-sm font-semibold text-accent-ink">Chyba 404</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">Tahle stránka neexistuje.</h1>
      <p className="mt-5 text-lg text-muted">Možná byla přesunuta, nebo jste se překlepli v adrese.</p>
      <ButtonLink href="/" size="lg" className="mt-10">
        Zpět na úvod
      </ButtonLink>
    </section>
  );
}
