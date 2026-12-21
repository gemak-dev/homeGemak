import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { SystemCard } from "@/components/SystemCard";
import { SITE_CONFIG } from "@/data/site";
import {
  SYSTEMS,
  getRelatedSystems,
  getSystemBySlug,
  type SystemIconKey,
} from "@/data/systems";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const dynamicParams = false;

const ICONS: Record<SystemIconKey, typeof Layers> = {
  layers: Layers,
  calendar: Calendar,
  users: Users,
  truck: Truck,
  globe: Globe,
  sparkles: Sparkles,
};

export function generateStaticParams() {
  return SYSTEMS.map((system) => ({ slug: system.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const system = getSystemBySlug(slug);

  if (!system) {
    return {
      title: "Sistema no encontrado",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${SITE_CONFIG.url}/sistemas/${system.slug}`;

  return {
    title: { absolute: system.seoTitle },
    description: system.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: system.seoTitle,
      description: system.seoDescription,
      url: canonicalUrl,
      type: "website",
      locale: SITE_CONFIG.locale,
      images: [
        {
          url: "/assets/og-gemak.jpg",
          width: 1200,
          height: 630,
          alt: system.name,
        },
      ],
    },
  };
}

export default async function SystemDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const system = getSystemBySlug(slug);

  if (!system) {
    notFound();
  }

  const Icon = ICONS[system.icon];
  const deliveryLabel =
    system.deliveryType === "a-medida"
      ? "Desarrollo a medida"
      : "Producto propio GEMAK";
  const whatsappHref = buildWhatsAppUrl(system.whatsappPrompt);
  const mailtoHref = buildMailtoUrl(
    `Cotización: ${system.name}`,
    `Hola GEMAK,\n\nMe interesa recibir más información o cotizar el sistema "${system.name}".\n\nDetalles de mi proyecto:\n`,
  );
  const related = getRelatedSystems(system.slug, 2);

  const structuredData = [
    serviceJsonLd(system),
    breadcrumbJsonLd([
      { name: "Inicio", url: `${SITE_CONFIG.url}/` },
      { name: "Sistemas", url: `${SITE_CONFIG.url}/sistemas` },
      { name: system.shortTitle, url: `${SITE_CONFIG.url}/sistemas/${system.slug}` },
    ]),
  ];

  return (
    <main>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section className="border-b border-border-subtle bg-gradient-to-b from-slate-50 to-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-muted"
          >
            <Link href="/" className="hover:text-ink">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/sistemas" className="hover:text-ink">
              Sistemas
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-ink">{system.shortTitle}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-obsidian text-brand-cyan">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-body">
              {system.category}
            </span>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-brand">
              {deliveryLabel}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {system.name}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-body">
            {system.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Solicitar cotización / demo por WhatsApp
            </a>
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-blue-200 hover:bg-slate-50"
            >
              <Mail className="h-4 w-4 text-brand" aria-hidden="true" />
              Consultar por correo
            </a>
          </div>
        </div>
      </section>

      {/* Problem + Ideal For */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              El desafío que resuelve
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">
              Diseñado para tu operación real, sin funciones de relleno
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-body">
              {system.problemSolved}
            </p>
            <p className="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 p-4 text-sm text-slate-body">
              <strong className="font-semibold text-ink">
                100% personalizable:
              </strong>{" "}
              esta solución no es una plantilla rígida. Definimos contigo los
              módulos, pantallas y reglas exactas que necesitas antes de
              construirla.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface/70 p-7 lg:col-span-6">
            <h2 className="text-lg font-bold text-ink">
              ¿Para quién es ideal esta solución?
            </h2>
            <p className="mt-1 text-sm text-slate-body">
              Tanto si eres un profesional independiente o particular como si
              diriges una empresa:
            </p>
            <ul className="mt-5 space-y-3 text-sm text-slate-body">
              {system.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Customizable Modules */}
      <section className="border-y border-border-subtle bg-surface/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Alcance personalizable
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Módulos y funcionalidades que podemos incluir
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {system.modules.map((mod, index) => (
              <div
                key={mod}
                className="rounded-2xl border border-border-subtle bg-white p-5 shadow-2xs"
              >
                <span className="font-mono text-xs font-bold text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
                  {mod}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits + Architecture */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-border-subtle bg-surface/50 p-7">
            <div className="flex items-center gap-2.5">
              <ShieldCheck
                className="h-5 w-5 text-brand"
                aria-hidden="true"
              />
              <h2 className="text-lg font-bold text-ink">
                Beneficios principales
              </h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-body">
              {system.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-obsidian p-7 text-white">
            <div className="flex items-center gap-2.5">
              <Cpu className="h-5 w-5 text-brand-cyan" aria-hidden="true" />
              <h2 className="text-lg font-bold text-white">
                Estándares de arquitectura y seguridad
              </h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {system.architectureHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related systems */}
      <section className="border-t border-border-subtle bg-surface/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                Explora más opciones
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink">
                Otras soluciones relacionadas
              </h2>
            </div>
            <Link
              href="/sistemas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-bright"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Volver al catálogo completo
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <SystemCard key={item.slug} system={item} showQuoteButton />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`¿Quieres adaptar "${system.shortTitle}" a tu proyecto?`}
        description="Cuéntanos qué módulos necesitas y te preparamos una propuesta clara de alcance y tiempos."
        whatsappMessage={system.whatsappPrompt}
        emailSubject={`Cotización: ${system.name}`}
      />
    </main>
  );
}
