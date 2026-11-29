import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { CookieBar } from "@/components/cookie-bar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { Providers } from "@/components/providers";
import { themeScript } from "@/components/theme-toggle";
import { siteConfig } from "@/config/site";
import { organizationLd, websiteLd } from "@/lib/structured-data";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const title = `Tvorba e-shopů na míru | ${siteConfig.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "tvorba e-shopu",
    "e-shop na míru",
    "Shopify",
    "e-shop pro živnostníky",
    "B2B e-shop",
    "napojení na Pohodu",
    "Heureka feed",
    "e-shop cena",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image", title, description: siteConfig.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="cs" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <Providers>
          <Header />
          <main id="obsah">{children}</main>
          <Footer />
          <CookieBar />
        </Providers>
        <JsonLd data={[organizationLd(), websiteLd()]} />
      </body>
    </html>
  );
}
