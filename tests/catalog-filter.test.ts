import { describe, expect, it, vi } from "vitest";
import {
  SYSTEM_CATEGORIES,
  SYSTEMS,
  filterSystemsByCategory,
} from "@/data/systems";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

import SystemDetailPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/sistemas/[slug]/page";
import { notFound } from "next/navigation";

describe("Catalog routes and filtering", () => {
  it("generates static params for all 6 systems", () => {
    const params = generateStaticParams();
    expect(params).toHaveLength(6);
    expect(params.map((p) => p.slug)).toEqual(SYSTEMS.map((s) => s.slug));
  });

  it("generates canonical SEO metadata for valid system slugs", async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "gestion-empresarial-erp" }),
    });
    const titleText =
      typeof meta.title === "string"
        ? meta.title
        : ((meta.title as { absolute?: string } | null)?.absolute ?? "");
    expect(titleText).toContain("GEMAK");
    expect(meta.alternates?.canonical).toBe(
      "https://gemak.dev/sistemas/gestion-empresarial-erp",
    );
  });

  it("returns safe fallback metadata and calls notFound() for unknown system slugs", async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "no-existe" }),
    });
    expect(meta.robots).toEqual({ index: false, follow: false });

    await expect(
      SystemDetailPage({
        params: Promise.resolve({ slug: "no-existe" }),
      }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFound).toHaveBeenCalled();
  });

  it("cycles through every category with non-empty results and restores all 6 on Todas", () => {
    for (const category of SYSTEM_CATEGORIES) {
      const filtered = filterSystemsByCategory(category);
      expect(filtered.length).toBeGreaterThanOrEqual(1);
      expect(filtered.every((item) => item.category === category)).toBe(true);
    }
    expect(filterSystemsByCategory("Todas")).toHaveLength(6);
  });
});
