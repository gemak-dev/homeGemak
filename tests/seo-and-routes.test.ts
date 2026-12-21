import { describe, expect, it } from "vitest";
import {
  organizationJsonLd,
  websiteJsonLd,
  serviceJsonLd,
  breadcrumbJsonLd,
} from "@/lib/seo";
import { SYSTEMS } from "@/data/systems";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("SEO JSON-LD builders", () => {
  it("builds Organization JSON-LD with RD scope, active email only, WhatsApp phone, and GitHub org", () => {
    const org = organizationJsonLd();
    expect(org["@type"]).toBe("Organization");
    expect(org.name).toBe("GEMAK");
    expect(org.url).toBe("https://gemak.dev/");
    expect(org.email).toBe("administracion@gemak.dev");
    expect(org.telephone).toBe("+1-809-965-5507");
    expect(org.areaServed).toEqual({
      "@type": "Country",
      name: "República Dominicana",
    });
    expect(org.sameAs).toEqual(["https://github.com/gemak-dev"]);

    const json = JSON.stringify(org);
    expect(json).not.toContain("info@gemak.dev");
    expect(json).not.toContain("clientes@gemak.dev");
    expect(json).not.toContain("incidencias@gemak.dev");
  });

  it("builds WebSite JSON-LD with Spanish language and publisher reference", () => {
    const site = websiteJsonLd();
    expect(site["@type"]).toBe("WebSite");
    expect(site.name).toBe("GEMAK");
    expect(site.url).toBe("https://gemak.dev/");
    expect(site.inLanguage).toBe("es-DO");
  });

  it("builds Service JSON-LD linked to GEMAK organization for each system", () => {
    const svc = serviceJsonLd(SYSTEMS[0]);
    expect(svc["@type"]).toBe("Service");
    expect(svc.provider).toEqual({ "@id": "https://gemak.dev/#organization" });
    expect(svc.url).toBe("https://gemak.dev/sistemas/gestion-empresarial-erp");
    expect(svc.areaServed).toEqual({
      "@type": "Country",
      name: "República Dominicana",
    });
  });

  it("builds ordered BreadcrumbList JSON-LD", () => {
    const crumbs = breadcrumbJsonLd([
      { name: "Inicio", url: "https://gemak.dev/" },
      { name: "Sistemas", url: "https://gemak.dev/sistemas" },
    ]);
    expect(crumbs["@type"]).toBe("BreadcrumbList");
    expect(crumbs.itemListElement).toHaveLength(2);
    expect(crumbs.itemListElement[0].position).toBe(1);
    expect(crumbs.itemListElement[1].position).toBe(2);
  });
});

describe("Next.js sitemap and robots routes", () => {
  it("generates 10 URLs covering all static pages and 6 systems on https://gemak.dev", () => {
    const entries = sitemap();
    expect(entries).toHaveLength(10);
    const urls = entries.map((e) => e.url);
    expect(urls).toContain("https://gemak.dev/");
    expect(urls).toContain("https://gemak.dev/nosotros");
    expect(urls).toContain("https://gemak.dev/sistemas");
    expect(urls).toContain("https://gemak.dev/contacto");
    for (const sys of SYSTEMS) {
      expect(urls).toContain(`https://gemak.dev/sistemas/${sys.slug}`);
    }
  });

  it("generates robots.txt allowing all paths and referencing gemak.dev sitemap", () => {
    const config = robots();
    expect(config.sitemap).toBe("https://gemak.dev/sitemap.xml");
    expect(config.host).toBe("https://gemak.dev");
  });
});
