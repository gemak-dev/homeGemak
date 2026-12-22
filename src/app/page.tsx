import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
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
    title: "100% adaptado a tu necesidad",
    description:
      "Construimos desde herramientas personales y negocios independientes hasta sistemas empresariales completos.",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad y rendimiento real",
    description:
      "Buenas prácticas de ingeniería, cifrado HTTPS, accesos por roles y arquitecturas listas para escalar.",
  },
  {
    icon: MapPin,
    title: "Trato cercano en RD y remoto",
    description:
      "Comunicación directa en español desde República Dominicana, con avances claros y acompañamiento continuo.",
  },
] as const;

export default function HomePage() {
  const whatsappHref = buildWhatsAppUrl(SITE_CONFIG.defaultWhatsAppMessage);
  const featuredSystems = SYSTEMS.filter((sys) => sys.featured);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-gradient-to-b from-slate-50/90 via-white to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(11,99,229,0.08),transparent)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1 font-mono text-xs font-medium text-brand">
              <span
                className="h-2 w-2 rounded-full bg-brand-bright"
                aria-hidden="true"
              />
              REPÚBLICA DOMINICANA · SOFTWARE A MEDIDA
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Software sólido y a la medida para tus ideas y tu negocio.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-body sm:text-lg">
              En <strong className="font-semibold text-ink">GEMAK</strong>{" "}
              diseñamos y desarrollamos sistemas web, plataformas operativas y
              automatizaciones a la medida para{" "}
              <strong className="font-semibold text-ink">
                empresas, emprendedores y particulares
              </strong>
              . Si tienes una necesidad concreta o una idea que quieres volver
              realidad, la convertimos en software confiable.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/sistemas"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                Explorar catálogo de sistemas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-2xs transition-colors hover:border-blue-200 hover:bg-slate-50"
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
              <span className="font-medium text-slate-body">
                {SITE_CONFIG.whatsappDisplay}
              </span>{" "}
              y{" "}
              <span className="font-medium text-slate-body">
                {SITE_CONFIG.primaryEmail}
              </span>
              .
            </p>
          </div>

          {/* Dark architectural GEMAK showcase panel */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-obsidian p-7 text-white shadow-2xl shadow-slate-900/15 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-bright/20 blur-3xl"
              />

              <div className="relative z-10 flex items-center justify-between border-b border-slate-800/80 pb-5">
                <span className="font-mono text-[0.7rem] tracking-[0.2em] text-slate-400 uppercase">
                  GEMAK.DEV · STUDIO
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[0.65rem] text-brand-cyan">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />A MEDIDA
                </span>
              </div>

              <div className="relative z-10 my-7 flex flex-col items-center text-center">
                <div className="relative flex h-36 w-36 items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full bg-brand-bright/25 blur-2xl"
                  />
                  <img
                    src="/assets/gemak-mark.jpg"
                    alt="Emblema hexagonal metálico de GEMAK"
                    width={384}
                    height={384}
                    className="relative h-32 w-32 rounded-full object-cover [mask-image:radial-gradient(circle_at_50%_50%,#000_58%,transparent_88%)]"
                  />
                </div>
                <p className="mt-3 font-mono text-xs tracking-[0.28em] text-slate-300 uppercase">
                  INGENIERÍA DE SOFTWARE
                </p>
              </div>

              <ul className="relative z-10 space-y-3 border-t border-slate-800/80 pt-5 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <span>Sistemas diseñados desde cero para tu flujo real</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <span>
                    Para empresas, profesionales independientes o ideas propias
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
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
      <section className="border-b border-border-subtle bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          {GUARANTEES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-brand">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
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
      <section className="bg-surface/70 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                Catálogo de soluciones
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Sistemas diseñados a la medida de lo que necesitas
              </h2>
              <p className="mt-3 text-base text-slate-body">
                Cada sistema se construye y adapta a tu proyecto —ya sea para
                organizar tu empresa, lanzar un emprendimiento o resolver una
                necesidad particular.
              </p>
            </div>
            <Link
              href="/sistemas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-bright"
            >
              Ver catálogo completo y filtros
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
      <section className="border-y border-border-subtle bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Cómo trabajamos
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Un proceso claro, sin rodeos ni sorpresas
            </h2>
            <p className="mt-3 text-base text-slate-body">
              Te acompañamos desde la primera conversación hasta que tu sistema
              esté operando en producción.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_PROCESS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-border-subtle bg-surface/60 p-6"
              >
                <span className="font-mono text-xs font-bold tracking-widest text-brand">
                  {step.number}
                </span>
                <h3 className="mt-3 text-base font-bold text-ink">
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
      <section className="bg-surface/50 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Sobre GEMAK
            </p>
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
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-bright"
            >
              Conoce nuestra Misión, Visión y Valores
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-2xs">
              <p className="font-mono text-xs font-semibold text-brand uppercase">
                Misión
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-body">
                {MISSION_VISION_VALUES.mission}
              </p>
            </div>
            <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-2xs">
              <p className="font-mono text-xs font-semibold text-brand uppercase">
                Visión
              </p>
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
