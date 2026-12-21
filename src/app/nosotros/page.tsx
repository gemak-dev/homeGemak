import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Eye, ShieldCheck } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import {
  MISSION_VISION_VALUES,
  SITE_CONFIG,
  TECHNICAL_CAPABILITIES,
  WORK_PROCESS,
} from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Nosotros — Misión, Visión y Valores",
  description:
    "Conoce a GEMAK, estudio de desarrollo de software a medida en República Dominicana para empresas, emprendedores y particulares. Descubre nuestra misión, visión y valores.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/nosotros`,
  },
  openGraph: {
    title: "Nosotros — Misión, Visión y Valores | GEMAK",
    description:
      "Estudio de desarrollo de software a medida en República Dominicana. Conoce nuestra filosofía, misión, visión y valores.",
    url: `${SITE_CONFIG.url}/nosotros`,
  },
};

export default function NosotrosPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Inicio", url: `${SITE_CONFIG.url}/` },
    { name: "Nosotros", url: `${SITE_CONFIG.url}/nosotros` },
  ]);

  return (
    <main>
      <JsonLd data={breadcrumbs} />

      {/* Editorial header */}
      <section className="border-b border-border-subtle bg-gradient-to-b from-slate-50 to-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Ruta de navegación"
            className="mb-6 flex items-center gap-2 text-xs text-slate-muted"
          >
            <Link href="/" className="hover:text-ink">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-ink">Nosotros</span>
          </nav>

          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Sobre GEMAK
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Tecnología construida con precisión para personas y empresas
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-body">
              {MISSION_VISION_VALUES.aboutLead}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-body">
              {MISSION_VISION_VALUES.aboutBody}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <article className="rounded-2xl border border-border-subtle bg-surface/60 p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-obsidian text-brand-cyan">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-ink">
              Nuestra Misión
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-body">
              {MISSION_VISION_VALUES.mission}
            </p>
          </article>

          <article className="rounded-2xl border border-border-subtle bg-surface/60 p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-obsidian text-brand-cyan">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-ink">
              Nuestra Visión
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-body">
              {MISSION_VISION_VALUES.vision}
            </p>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border-subtle bg-surface/70 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Principios
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Nuestros Valores
            </h2>
            <p className="mt-3 text-base text-slate-body">
              Los estándares que guían cada línea de código, cada arquitectura y
              cada relación con nuestros clientes.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MISSION_VISION_VALUES.values.map((val) => (
              <article
                key={val.number}
                className="rounded-2xl border border-border-subtle bg-white p-6 shadow-2xs"
              >
                <span className="font-mono text-xs font-bold tracking-widest text-brand">
                  {val.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-ink">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {val.description}
                </p>
              </article>
            ))}

            <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-obsidian p-6 text-white">
              <div>
                <ShieldCheck
                  className="h-6 w-6 text-brand-cyan"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg font-bold text-white">
                  Compromiso GEMAK
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  No importa el tamaño de tu proyecto: trabajamos con la misma
                  disciplina técnica para una idea personal que para un sistema
                  empresarial.
                </p>
              </div>
              <Link
                href="/sistemas"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white"
              >
                Ver catálogo de soluciones
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Capabilities & Methodology */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                Capacidades técnicas
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
                Ingeniería moderna pensada para durar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-body">
                Construimos soluciones limpias y mantenibles que puedas operar
                con tranquilidad y escalar cuando tu proyecto crezca.
              </p>

              <div className="mt-8 space-y-4">
                {WORK_PROCESS.map((step) => (
                  <div
                    key={step.number}
                    className="flex items-start gap-3 border-l-2 border-blue-200 pl-4"
                  >
                    <span className="font-mono text-xs font-bold text-brand">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-body">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {TECHNICAL_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-border-subtle bg-surface/60 p-6"
                >
                  <h3 className="text-base font-bold text-ink">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-body">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="¿Quieres conversar sobre tu proyecto o empresa?"
        description="Escríbenos directamente por WhatsApp o correo y te orientamos con claridad sobre la mejor forma de construir tu sistema."
      />
    </main>
  );
}
