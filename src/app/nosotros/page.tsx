import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Eye } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import {
  MISSION_VISION_VALUES,
  SITE_CONFIG,
  TECHNICAL_CAPABILITIES,
  WORK_PROCESS,
} from "@/data/site";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Nosotros — Misión, Visión y Valores",
  description:
    "Conoce a GEMAK, estudio de desarrollo de software a medida en República Dominicana para empresas, emprendedores y particulares. Descubre nuestra misión, visión y valores.",
  path: "/nosotros",
});

export default function NosotrosPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Inicio", url: `${SITE_CONFIG.url}/` },
    { name: "Nosotros", url: `${SITE_CONFIG.url}/nosotros` },
  ]);

  return (
    <main>
      <JsonLd data={breadcrumbs} />

      {/* Editorial header */}
      <section className="border-b border-border-subtle bg-white py-16 md:py-20">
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
            <p className="text-sm font-semibold text-brand">Sobre GEMAK</p>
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
      <section className="bg-surface/60 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <article className="rounded-xl border border-border-subtle bg-white p-8">
            <Compass className="h-6 w-6 text-brand" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink">
              Nuestra Misión
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-body">
              {MISSION_VISION_VALUES.mission}
            </p>
          </article>

          <article className="rounded-xl border border-border-subtle bg-white p-8">
            <Eye className="h-6 w-6 text-brand" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink">
              Nuestra Visión
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-body">
              {MISSION_VISION_VALUES.vision}
            </p>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border-subtle bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand">Principios</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Nuestros Valores
            </h2>
            <p className="mt-3 text-base text-slate-body">
              Los criterios que guían nuestro trabajo técnico y el trato con
              cada cliente.
            </p>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {MISSION_VISION_VALUES.values.map((val) => (
              <article
                key={val.number}
                className="border-t border-border-subtle pt-5"
              >
                <h3 className="text-lg font-bold text-ink">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {val.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & Methodology */}
      <section className="bg-surface/50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-brand">
                Capacidades técnicas
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
                Ingeniería pensada para durar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-body">
                Construimos soluciones limpias y mantenibles que puedas operar
                con tranquilidad y hacer crecer con el tiempo.
              </p>

              <div className="mt-8 space-y-4">
                {WORK_PROCESS.map((step, index) => (
                  <div
                    key={step.number}
                    className="border-l-2 border-slate-300 pl-4"
                  >
                    <h3 className="text-sm font-bold text-ink">
                      {index + 1}. {step.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-body">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {TECHNICAL_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-border-subtle bg-white p-6"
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
