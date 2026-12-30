import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { SystemCard } from "@/components/SystemCard";
import {
  MISSION_VISION_VALUES,
  SITE_CONFIG,
  WORK_PROCESS,
} from "@/data/site";
import { SYSTEMS } from "@/data/systems";
import { buildWhatsAppUrl } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "GEMAK — Desarrollo de Software a Medida | República Dominicana",
  description: SITE_CONFIG.description,
  path: "/",
  absoluteTitle: true,
});

const GUARANTEES = [
  {
    icon: Code2,
    title: "Adaptado a tu proyecto real",
    description:
      "Desarrollamos desde herramientas personales y negocios independientes hasta plataformas empresariales completas.",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad y rendimiento",
    description:
      "Arquitectura limpia, cifrado HTTPS, accesos por roles y una base pensada para crecer sin problemas.",
  },
  {
    icon: MapPin,
    title: "Trato directo en RD y remoto",
    description:
      "Comunicación clara en español desde República Dominicana, con avances visibles y acompañamiento continuo.",
  },
] as const;

export default function HomePage() {
  const whatsappHref = buildWhatsAppUrl(SITE_CONFIG.defaultWhatsAppMessage);
  const featuredSystems = SYSTEMS.filter((sys) => sys.featured);

  return (
    <main>
      {/* Hero */}
      <section className="border-b border-border-subtle bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-brand">
              Desarrollo de software a medida · República Dominicana
            </p>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.2rem] lg:leading-[1.08]">
              Software sólido y a la medida para tus ideas y tu negocio.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-body sm:text-lg">
              En <strong className="font-semibold text-ink">GEMAK</strong>{" "}
              diseñamos y construimos sistemas web, plataformas operativas y
              automatizaciones para{" "}
              <strong className="font-semibold text-ink">
                empresas, emprendedores y particulares
              </strong>
              . Si tienes una necesidad concreta o una idea que quieres llevar a
              producción, la convertimos en software confiable.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/sistemas"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0950ba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                Ver catálogo de sistemas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <MessageCircle
                  className="h-4 w-4 text-brand"
                  aria-hidden="true"
                />
                Cotizar por WhatsApp
              </a>
            </div>

            <p className="mt-5 text-xs text-slate-muted">
              Atención directa en{" "}
              <span className="font-mono text-slate-body">
                {SITE_CONFIG.whatsappDisplay}
              </span>{" "}
              y{" "}
              <span className="font-mono text-slate-body">
                {SITE_CONFIG.primaryEmail}
              </span>
              .
            </p>
          </div>

          {/* Architectural obsidian GEMAK showcase panel */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-obsidian p-7 text-white shadow-xl shadow-slate-900/10 sm:p-8">
              <div className="flex flex-col items-center border-b border-slate-800/80 pb-6 text-center">
                <img
                  src="/assets/gemak-mark.jpg"
                  alt="Emblema hexagonal metálico de GEMAK"
                  width={384}
                  height={384}
                  className="h-32 w-32 rounded-full object-cover [mask-image:radial-gradient(circle_at_50%_50%,#000_58%,transparent_88%)]"
                />
                <p className="mt-3 text-base font-bold tracking-[0.18em] text-white">
                  GEMAK
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Ingeniería de software a la medida
                </p>
              </div>

              <ul className="divide-y divide-slate-800/80 pt-2 text-sm text-slate-300">
                <li className="flex items-center gap-3 py-3.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <span>Sistemas hechos a la medida de tu operación real</span>
                </li>
                <li className="flex items-center gap-3 py-3.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <span>
                    Para empresas, negocios independientes o proyectos propios
                  </span>
                </li>
                <li className="flex items-center gap-3 pt-3.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <span>Estándares modernos de seguridad, nube y velocidad</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantees strip */}
      <section className="border-b border-border-subtle bg-surface/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          {GUARANTEES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-bold text-ink">{item.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-body">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Catalog preview */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-brand">
                Catálogo de soluciones
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Sistemas diseñados a la medida de lo que necesitas
              </h2>
              <p className="mt-3 text-base text-slate-body">
                Cada sistema se adapta a tu proyecto, ya sea para organizar una
                empresa, lanzar un emprendimiento o resolver una necesidad
                particular.
              </p>
            </div>
            <Link
              href="/sistemas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-[#0950ba]"
            >
              Ver catálogo con filtros
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredSystems.map((system) => (
              <SystemCard key={system.slug} system={system} />
            ))}
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="border-y border-border-subtle bg-surface/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand">Cómo trabajamos</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Un proceso claro de principio a fin
            </h2>
            <p className="mt-3 text-base text-slate-body">
              Te acompañamos desde la primera conversación hasta que tu sistema
              esté funcionando en producción.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_PROCESS.map((step, index) => (
              <div
                key={step.number}
                className="border-t-2 border-slate-300 pt-5"
              >
                <span className="text-xs font-bold text-brand">
                  Paso {index + 1}
                </span>
                <h3 className="mt-2 text-base font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-brand">Sobre GEMAK</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Ingeniería seria, trato directo y visión de largo plazo
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-body">
              {MISSION_VISION_VALUES.aboutLead}
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-body">
              {MISSION_VISION_VALUES.aboutBody}
            </p>
            <Link
              href="/nosotros"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-[#0950ba]"
            >
              Conoce nuestra Misión, Visión y Valores
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-xl border border-border-subtle bg-surface/60 p-6">
              <p className="text-xs font-bold text-brand">Misión</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-body">
                {MISSION_VISION_VALUES.mission}
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-surface/60 p-6">
              <p className="text-xs font-bold text-brand">Visión</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-body">
                {MISSION_VISION_VALUES.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
