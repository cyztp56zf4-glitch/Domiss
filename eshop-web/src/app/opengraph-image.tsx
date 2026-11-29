import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { packages } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { formatCZK } from "@/lib/format";

export const alt = `${siteConfig.name} – tvorba e-shopů na míru`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const dir = join(process.cwd(), "src/assets/fonts");
  const [latin, latinExt] = await Promise.all([
    readFile(join(dir, "inter-latin-700-normal.woff")),
    readFile(join(dir, "inter-latin-ext-700-normal.woff")),
  ]);
  const start = packages.find((p) => p.id === "start")!;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 80% 20%, #0b2a55 0%, #000 55%)",
          color: "#fff",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#0062d1" }} />
          </div>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, letterSpacing: -4, lineHeight: 1.02 }}>E-shop, který prodává.</div>
          <div style={{ fontSize: 92, letterSpacing: -4, lineHeight: 1.02, color: "rgba(255,255,255,0.45)" }}>Ne jen vypadá.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "rgba(255,255,255,0.75)" }}>
          <span>E-shopy na míru pro české podnikatele</span>
          <span style={{ color: "#6aa8ff" }}>od {formatCZK(start.priceFrom)}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: latin, weight: 700, style: "normal" },
        { name: "Inter", data: latinExt, weight: 700, style: "normal" },
      ],
    },
  );
}
