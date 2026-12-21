import { describe, expect, it } from "vitest";
import {
  SITE_CONFIG,
  MISSION_VISION_VALUES,
  WORK_PROCESS,
} from "@/data/site";
import {
  SYSTEMS,
  SYSTEM_CATEGORIES,
  getSystemBySlug,
  getRelatedSystems,
  filterSystemsByCategory,
} from "@/data/systems";
import {
  buildWhatsAppUrl,
  buildMailtoUrl,
  getActiveEmails,
} from "@/lib/contact";

describe("SITE_CONFIG & contact helpers", () => {
  it("exposes only active operational email (administracion@gemak.dev) and hides uncreated mailboxes", () => {
    const active = getActiveEmails();
    expect(active).toHaveLength(1);
    expect(active[0].address).toBe("administracion@gemak.dev");

    const serialized = JSON.stringify(active);
    expect(serialized).not.toContain("info@gemak.dev");
    expect(serialized).not.toContain("clientes@gemak.dev");
    expect(serialized).not.toContain("incidencias@gemak.dev");
  });

  it("encodes Spanish accents and punctuation cleanly in WhatsApp URLs without double-encoding", () => {
    const msg =
      "Hola GEMAK, quiero cotizar: Gestión Empresarial (¿disponible para diseño a medida?)";
    const url = buildWhatsAppUrl(msg);
    expect(url.startsWith("https://wa.me/18099655507?text=")).toBe(true);
    expect(url).not.toContain("%25");
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toBe(msg);
  });

  it("builds mailto links targeting administracion@gemak.dev by default", () => {
    const mailto = buildMailtoUrl("Cotización de sistema", "Hola GEMAK");
    expect(mailto.startsWith("mailto:administracion@gemak.dev?")).toBe(true);
    expect(mailto).toContain("subject=");
    expect(mailto).toContain("body=");
  });

  it("defines RD geographic focus, Misión, Visión, 5 Valores, and 4 process steps", () => {
    expect(SITE_CONFIG.country).toBe("República Dominicana");
    expect(SITE_CONFIG.githubUrl).toBe("https://github.com/gemak-dev");
    expect(MISSION_VISION_VALUES.mission.length).toBeGreaterThan(40);
    expect(MISSION_VISION_VALUES.vision.length).toBeGreaterThan(40);
    expect(MISSION_VISION_VALUES.values).toHaveLength(5);
    expect(WORK_PROCESS).toHaveLength(4);
  });
});

describe("SYSTEMS catalog data & queries", () => {
  const expectedSlugs = [
    "gestion-empresarial-erp",
    "reservas-y-citas",
    "portal-clientes-crm",
    "control-operativo-logistica",
    "plataformas-web-ecommerce",
    "automatizacion-integraciones-ia",
  ];

  it("contains all 6 required custom solutions with unique slugs and rich content", () => {
    expect(SYSTEMS).toHaveLength(6);
    const slugs = SYSTEMS.map((s) => s.slug);
    expect(slugs).toEqual(expectedSlugs);
    expect(new Set(slugs).size).toBe(6);

    for (const sys of SYSTEMS) {
      expect(sys.deliveryType).toBe("a-medida");
      expect(sys.modules.length).toBeGreaterThanOrEqual(5);
      expect(sys.idealFor.length).toBeGreaterThanOrEqual(3);
      expect(sys.benefits.length).toBeGreaterThanOrEqual(3);
      expect(sys.whatsappPrompt.length).toBeGreaterThan(15);
    }
  });

  it("returns at least 1 solution for every category and all 6 for Todas", () => {
    for (const cat of SYSTEM_CATEGORIES) {
      expect(filterSystemsByCategory(cat).length).toBeGreaterThanOrEqual(1);
    }
    expect(filterSystemsByCategory("Todas")).toHaveLength(6);
  });

  it("handles unknown slugs safely and returns distinct related systems", () => {
    expect(getSystemBySlug("no-existe")).toBeUndefined();
    const erp = getSystemBySlug("gestion-empresarial-erp");
    expect(erp?.name).toContain("Gestión Empresarial");

    const related = getRelatedSystems("gestion-empresarial-erp", 2);
    expect(related).toHaveLength(2);
    expect(related.every((r) => r.slug !== "gestion-empresarial-erp")).toBe(
      true,
    );
    expect(new Set(related.map((r) => r.slug)).size).toBe(2);
  });
});
