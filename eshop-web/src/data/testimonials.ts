/**
 * RECENZE
 * Sekce recenzí se na webu zobrazí automaticky, jakmile sem přidáte alespoň jednu recenzi.
 * Používejte jen skutečné recenze se souhlasem klienta.
 *
 * Příklad:
 * {
 *   name: "Jana Nováková",
 *   role: "majitelka",
 *   company: "Název e-shopu",
 *   text: "Text recenze…",
 *   url: "https://www.e-shop-klienta.cz", // nepovinné
 *   rating: 5, // nepovinné, 1–5
 * },
 */

export type Testimonial = {
  name: string;
  role?: string;
  company?: string;
  text: string;
  url?: string;
  rating?: number;
};

export const testimonials: Testimonial[] = [];
