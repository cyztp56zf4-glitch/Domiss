import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import {
  budgetOptions,
  collectErrors,
  industryOptions,
  inquirySchema,
  labelFor,
  packageOptions,
} from "@/lib/inquiry";

export const runtime = "nodejs";

/** Minimální doba vyplnění formuláře – rychlejší odeslání je skoro jistě bot */
const MIN_FILL_MS = 3000;

/** Jednoduchý rate limit v paměti instance (5 poptávek / 10 min / IP) */
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Neplatný požadavek." }, { status: 400 });
  }

  // Honeypot a časová kontrola: botovi tváříme úspěch, nic neodesíláme
  const raw = body as Record<string, unknown>;
  const startedAt = typeof raw?.startedAt === "number" ? raw.startedAt : undefined;
  if ((typeof raw?.website === "string" && raw.website.length > 0) || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Odeslali jste příliš mnoho poptávek. Zkuste to prosím za pár minut." },
      { status: 429 },
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Zkontrolujte prosím označená pole.", errors: collectErrors(parsed.error) },
      { status: 422 },
    );
  }

  const data = parsed.data;
  const rows: [string, string][] = [
    ["Jméno", data.name],
    ["Firma", data.company || "—"],
    ["E-mail", data.email],
    ["Telefon", data.phone || "—"],
    ["Balíček", labelFor(packageOptions, data.package)],
    ["Obor", labelFor(industryOptions, data.industry)],
    ["Rozpočet", labelFor(budgetOptions, data.budget)],
  ];

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nZpráva:\n${data.message}`;
  const html = `
    <div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;color:#1d1d1f">
      <h2 style="margin:0 0 16px">Nová poptávka z webu ${escapeHtml(siteConfig.name)}</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="color:#6e6e73;padding-right:16px">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px">Zpráva</h3>
      <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(data.message)}</p>
    </div>`;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL || siteConfig.contact.email;
  const from = process.env.RESEND_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[poptavka] RESEND_API_KEY není nastaven – poptávka jen vypsána do konzole:\n" + text);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[poptavka] Chybí RESEND_API_KEY");
    return NextResponse.json(
      { ok: false, message: `Formulář je dočasně mimo provoz. Napište nám prosím na ${siteConfig.contact.email}.` },
      { status: 500 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()),
      replyTo: data.email,
      subject: `Nová poptávka: ${data.name}${data.company ? ` (${data.company})` : ""}`,
      text,
      html,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[poptavka] Odeslání selhalo", err);
    return NextResponse.json(
      { ok: false, message: `Poptávku se nepodařilo odeslat. Zkuste to prosím znovu nebo napište na ${siteConfig.contact.email}.` },
      { status: 502 },
    );
  }
}
