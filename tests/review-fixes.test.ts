import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/font/google", () => ({
  Plus_Jakarta_Sans: () => ({ variable: "--font-plus-jakarta-sans" }),
  JetBrains_Mono: () => ({ variable: "--font-jetbrains-mono" }),
}));

import { buildMailtoUrl } from "@/lib/contact";
import { metadata as rootMetadata } from "@/app/layout";
import { metadata as nosotrosMetadata } from "@/app/nosotros/page";
import { metadata as sistemasMetadata } from "@/app/sistemas/page";
import { metadata as contactoMetadata } from "@/app/contacto/page";
import { generateMetadata as generateSystemMetadata } from "@/app/sistemas/[slug]/page";

const ROOT = path.resolve(__dirname, "..");

describe("Code review regression tests", () => {
  it("Important #1: subpages emit full Open Graph (image, type, locale, siteName) and matching Twitter metadata", async () => {
    const slugMeta = await generateSystemMetadata({
      params: Promise.resolve({ slug: "gestion-empresarial-erp" }),
    });

    for (const meta of [
      nosotrosMetadata,
      sistemasMetadata,
      contactoMetadata,
      slugMeta,
    ]) {
      const og = meta.openGraph as Record<string, unknown> | undefined;
      expect(og).toBeDefined();
      expect(og?.type).toBe("website");
      expect(og?.locale).toBe("es_DO");
      expect(og?.siteName).toBe("GEMAK");
      expect(Array.isArray(og?.images)).toBe(true);
      expect((og?.images as unknown[]).length).toBeGreaterThanOrEqual(1);

      const tw = meta.twitter as Record<string, unknown> | undefined;
      expect(tw).toBeDefined();
      expect(tw?.card).toBe("summary_large_image");
      expect(tw?.title).toBe(og?.title);
      expect(tw?.description).toBe(og?.description);
    }
  });

  it("Important #2: RootLayout does not leak robots or homepage canonical onto 404 pages", () => {
    expect(rootMetadata.robots).toBeUndefined();
    expect(rootMetadata.alternates).toBeUndefined();
  });

  it("Important #3: buildMailtoUrl encodes spaces as %20 per RFC 6068 (never +)", () => {
    const url = buildMailtoUrl(
      "Cotización: Gestión Empresarial",
      "Hola GEMAK, quiero más información.",
    );
    expect(url).toContain("subject=Cotizaci%C3%B3n%3A%20Gesti%C3%B3n%20Empresarial");
    expect(url).toContain("body=Hola%20GEMAK%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n.");
    expect(url).not.toContain("+");
  });

  it("Important #4: CopyEmailButton cleans up textarea in finally, checks execCommand result, and clears timer ref", () => {
    const src = readFileSync(
      path.join(ROOT, "src/components/CopyEmailButton.tsx"),
      "utf8",
    );
    expect(src).toContain("finally");
    expect(src).toContain("useRef");
    expect(src).toContain("clearTimeout");
    expect(src).toMatch(/const\s+ok\s*=\s*document\.execCommand\("copy"\)/);
  });

  it("Important #5: SystemCard title link preserves keyboard focus-visible ring", () => {
    const src = readFileSync(
      path.join(ROOT, "src/components/SystemCard.tsx"),
      "utf8",
    );
    expect(src).not.toContain('className="focus:outline-none"');
    expect(src).toContain("focus-visible:ring-2");
  });

  it("Important #6: CtaBand primary CTA and Footer bottom bar meet WCAG AA contrast", () => {
    const ctaSrc = readFileSync(
      path.join(ROOT, "src/components/CtaBand.tsx"),
      "utf8",
    );
    const footerSrc = readFileSync(
      path.join(ROOT, "src/components/Footer.tsx"),
      "utf8",
    );
    expect(ctaSrc).not.toContain("bg-brand-bright");
    expect(ctaSrc).toContain("bg-brand");
    expect(footerSrc).not.toContain("text-slate-500");
  });
});
