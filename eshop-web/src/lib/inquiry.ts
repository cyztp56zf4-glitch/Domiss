import { z } from "zod";
import { industries } from "@/data/industries";

export const packageOptions = [
  { value: "start", label: "Start" },
  { value: "business", label: "Business" },
  { value: "enterprise", label: "Enterprise" },
  { value: "sprava", label: "Správa a rozvoj" },
  { value: "nevim", label: "Zatím nevím, poraďte mi" },
] as const;

export const industryOptions = [
  ...industries.map((i) => ({ value: i.slug, label: i.name })),
  { value: "jiny", label: "Jiný obor" },
] as const;

export const budgetOptions = [
  { value: "do-20", label: "do 20 000 Kč" },
  { value: "20-50", label: "20 000 – 50 000 Kč" },
  { value: "50-100", label: "50 000 – 100 000 Kč" },
  { value: "100-250", label: "100 000 – 250 000 Kč" },
  { value: "250+", label: "250 000 Kč a více" },
  { value: "nevim", label: "Zatím nevím" },
] as const;

const phoneRegex = /^\+?[0-9 ()-]{9,20}$/;

export const inquirySchema = z.object({
  name: z.string("Napište prosím své jméno.").trim().min(2, "Napište prosím své jméno.").max(100, "Jméno je příliš dlouhé."),
  company: z.string().trim().max(120, "Název firmy je příliš dlouhý.").optional().default(""),
  email: z.string("Zkontrolujte prosím e-mail.").trim().max(160).pipe(z.email("Zkontrolujte prosím e-mail.")),
  phone: z
    .string()
    .trim()
    .max(20)
    .optional()
    .default("")
    .refine((v) => v === "" || phoneRegex.test(v), "Zkontrolujte prosím telefon (např. +420 777 123 456)."),
  package: z.enum(packageOptions.map((o) => o.value) as [string, ...string[]], "Vyberte balíček."),
  industry: z.enum(industryOptions.map((o) => o.value) as [string, ...string[]], "Vyberte obor."),
  budget: z.enum(budgetOptions.map((o) => o.value) as [string, ...string[]], "Vyberte rozpočet."),
  message: z
    .string("Napište nám pár vět o svém e-shopu.")
    .trim()
    .min(10, "Napište nám pár vět o svém e-shopu (alespoň 10 znaků).")
    .max(4000, "Zpráva je příliš dlouhá."),
  gdpr: z.literal(true, "Bez souhlasu se zpracováním údajů vám nemůžeme odpovědět."),
  /** Honeypot – musí zůstat prázdný */
  website: z.string().max(0).optional().default(""),
  /** Čas otevření formuláře (ms) – ochrana proti botům */
  startedAt: z.number().optional(),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type InquiryData = z.output<typeof inquirySchema>;

export type InquiryErrors = Partial<Record<keyof InquiryData, string>>;

export function collectErrors(error: z.ZodError): InquiryErrors {
  const out: InquiryErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof InquiryData | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

export function labelFor(options: readonly { value: string; label: string }[], value: string) {
  return options.find((o) => o.value === value)?.label ?? value;
}
