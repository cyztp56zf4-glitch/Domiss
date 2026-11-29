"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { siteConfig } from "@/config/site";
import {
  budgetOptions,
  collectErrors,
  industryOptions,
  inquirySchema,
  packageOptions,
  type InquiryData,
  type InquiryErrors,
} from "@/lib/inquiry";
import { useInquiry } from "../inquiry-context";
import { buttonStyles } from "../ui/button";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  package: string;
  industry: string;
  budget: string;
  message: string;
  gdpr: boolean;
  website: string;
};

const empty: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  package: "",
  industry: "",
  budget: "",
  message: "",
  gdpr: false,
  website: "",
};

const inputCls =
  "block w-full rounded-xl border border-line bg-bg px-4 py-3 text-[16px] text-fg placeholder:text-muted/70 transition-[border-color,box-shadow] focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-red-500/15";

function Field({
  id,
  label,
  optional,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && <span className="text-xs font-normal text-muted">nepovinné</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function InquiryForm({ defaultIndustry, defaultPackage }: { defaultIndustry?: string; defaultPackage?: string }) {
  const { prefill } = useInquiry();
  const initial: FormState = { ...empty, industry: defaultIndustry ?? "", package: defaultPackage ?? "" };
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [appliedNonce, setAppliedNonce] = useState(0);
  const [highlight, setHighlight] = useState(false);
  const startedAt = useRef<number | null>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Předvyplnění z ceníku / kalkulačky (úprava stavu během renderu při změně nonce)
  if (prefill.nonce !== appliedNonce) {
    setAppliedNonce(prefill.nonce);
    setForm((f) => ({
      ...f,
      package: prefill.package ?? f.package,
      industry: prefill.industry ?? f.industry,
      budget: prefill.budget ?? f.budget,
      message: prefill.message ?? f.message,
    }));
    setStatus("idle");
    setHighlight(true);
  }

  useEffect(() => {
    if (!highlight) return;
    const t = window.setTimeout(() => setHighlight(false), 1600);
    return () => window.clearTimeout(t);
  }, [highlight]);

  function onChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target;
    const v = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm((f) => ({ ...f, [name]: v }));
    if (errors[name as keyof InquiryData]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = { ...form, startedAt: startedAt.current ?? undefined };
    const parsed = inquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errs = collectErrors(parsed.error);
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) document.getElementById(`f-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    setServerMessage("");
    try {
      const res = await fetch("/api/poptavka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: InquiryErrors };
      if (res.ok && data.ok) {
        setStatus("success");
        setForm(initial);
        setErrors({});
      } else {
        setStatus("error");
        setServerMessage(data.message ?? "Něco se pokazilo. Zkuste to prosím znovu.");
        if (data.errors) setErrors(data.errors);
      }
    } catch {
      setStatus("error");
      setServerMessage(`Nepodařilo se spojit se serverem. Zkuste to znovu nebo napište na ${siteConfig.contact.email}.`);
    }
  }

  const a = (name: keyof InquiryData) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `f-${name}-error` : undefined,
  });

  return (
    <div
      className={`relative rounded-[2rem] border bg-card p-6 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.35)] transition-[border-color,box-shadow] duration-700 sm:p-9 ${
        highlight ? "border-accent ring-4 ring-accent/15" : "border-line"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
            role="status"
          >
            <motion.span initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>
              <CircleCheck className="size-16 text-green-600 dark:text-green-400" strokeWidth={1.5} aria-hidden="true" />
            </motion.span>
            <h3 className="mt-6 text-3xl font-semibold tracking-tight">Děkujeme, poptávka dorazila.</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-muted">
              Ozveme se vám {siteConfig.responseTime}. Mezitím si můžete projít, co umíme ve vašem oboru.
            </p>
            <button type="button" onClick={() => setStatus("idle")} className={`${buttonStyles.secondary} ${buttonStyles.sizes.md} mt-8`}>
              Odeslat další poptávku
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="f-name" label="Jméno a příjmení" error={errors.name}>
                <input {...a("name")} type="text" autoComplete="name" value={form.name} onChange={onChange} className={inputCls} required />
              </Field>
              <Field id="f-company" label="Firma" optional error={errors.company}>
                <input {...a("company")} type="text" autoComplete="organization" value={form.company} onChange={onChange} className={inputCls} />
              </Field>
              <Field id="f-email" label="E-mail" error={errors.email}>
                <input {...a("email")} type="email" autoComplete="email" inputMode="email" value={form.email} onChange={onChange} className={inputCls} required />
              </Field>
              <Field id="f-phone" label="Telefon" optional error={errors.phone}>
                <input
                  {...a("phone")}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+420"
                  value={form.phone}
                  onChange={onChange}
                  className={inputCls}
                />
              </Field>
              <Field id="f-package" label="Balíček" error={errors.package}>
                <select {...a("package")} value={form.package} onChange={onChange} className={inputCls} required>
                  <option value="" disabled>
                    Vyberte…
                  </option>
                  {packageOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="f-industry" label="Obor" error={errors.industry}>
                <select {...a("industry")} value={form.industry} onChange={onChange} className={inputCls} required>
                  <option value="" disabled>
                    Vyberte…
                  </option>
                  {industryOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="f-budget" label="Rozpočet" error={errors.budget} className="sm:col-span-2">
                <select {...a("budget")} value={form.budget} onChange={onChange} className={inputCls} required>
                  <option value="" disabled>
                    Vyberte…
                  </option>
                  {budgetOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="f-message" label="Co prodáváte a co od e-shopu čekáte?" error={errors.message} className="sm:col-span-2">
                <textarea
                  {...a("message")}
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  placeholder="Např. prodáváme přírodní kosmetiku, máme 80 produktů a chceme přejít ze Shoptetu…"
                  className={`${inputCls} resize-y`}
                  required
                />
              </Field>

              {/* Honeypot – lidé ho nevidí, boti vyplní */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="f-website">Web (nevyplňujte)</label>
                <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
              </div>

              <div className="sm:col-span-2">
                <label className="flex cursor-pointer gap-3 text-sm leading-relaxed text-muted">
                  <input
                    {...a("gdpr")}
                    type="checkbox"
                    checked={form.gdpr}
                    onChange={onChange}
                    className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-[var(--accent)]"
                  />
                  <span>
                    Souhlasím se{" "}
                    <Link href="/ochrana-osobnich-udaju" className="text-accent-ink underline underline-offset-2">
                      zpracováním osobních údajů
                    </Link>{" "}
                    za účelem vyřízení poptávky.
                  </span>
                </label>
                {errors.gdpr && (
                  <p id="f-gdpr-error" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                    {errors.gdpr}
                  </p>
                )}
              </div>
            </div>

            {status === "error" && serverMessage && (
              <p role="alert" className="mt-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
                {serverMessage}
              </p>
            )}

            <button type="submit" disabled={status === "sending"} className={`${buttonStyles.primary} ${buttonStyles.sizes.lg} mt-7 w-full`}>
              {status === "sending" ? (
                <>
                  <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
                  Odesílám…
                </>
              ) : (
                "Odeslat nezávaznou poptávku"
              )}
            </button>
            <p className="mt-4 text-center text-xs text-muted">Odpovíme {siteConfig.responseTime}. Žádný spam, žádné závazky.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
