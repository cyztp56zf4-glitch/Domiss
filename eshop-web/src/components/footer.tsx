import Link from "next/link";
import { navItems, siteConfig } from "@/config/site";
import { industries } from "@/data/industries";
import { CookieSettingsButton } from "./cookie-bar";
import { Logo } from "./logo";

export function Footer() {
  const { contact, social } = siteConfig;
  const socials = Object.entries(social).filter(([, url]) => url);
  const linkCls = "text-muted transition-colors hover:text-fg";

  return (
    <footer className="border-t border-line bg-bg-alt">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{siteConfig.tagline}. Od živnostníků po velké firmy.</p>
            <ul className="mt-6 space-y-2 text-sm">
              <li>
                <a href={`mailto:${contact.email}`} className={linkCls}>
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${contact.phoneHref}`} className={linkCls}>
                  {contact.phone}
                </a>
              </li>
              <li className="text-muted">IČO: {contact.ico}</li>
            </ul>
          </div>

          <nav aria-label="Web" className="md:col-span-2">
            <p className="text-sm font-semibold">Web</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={linkCls}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Obory" className="md:col-span-3">
            <p className="text-sm font-semibold">Obory</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/obory/${i.slug}`} className={linkCls}>
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Právní informace" className="md:col-span-3">
            <p className="text-sm font-semibold">Informace</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/obchodni-podminky" className={linkCls}>
                  Obchodní podmínky
                </Link>
              </li>
              <li>
                <Link href="/ochrana-osobnich-udaju" className={linkCls}>
                  Ochrana osobních údajů
                </Link>
              </li>
              <li>
                <Link href="/cookies" className={linkCls}>
                  Cookies
                </Link>
              </li>
              <li>
                <CookieSettingsButton className={`${linkCls} text-left`} />
              </li>
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} className={`${linkCls} capitalize`} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} · {contact.operator} · IČO {contact.ico}
          </p>
          <p>Navrženo a postaveno v Česku.</p>
        </div>
      </div>
    </footer>
  );
}
