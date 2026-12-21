import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  getActiveEmails,
} from "@/lib/contact";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta directamente a GEMAK en República Dominicana por WhatsApp (+1 809-965-5507) o correo (administracion@gemak.dev) para cotizar tu sistema a medida, agendar una demo o resolver consultas.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/contacto`,
  },
  openGraph: {
    title: "Contacto | GEMAK",
    description:
      "Canales directos por WhatsApp y correo para cotizar sistemas a la medida en República Dominicana.",
    url: `${SITE_CONFIG.url}/contacto`,
  },
};

const WHATSAPP_INTENTS = [
  {
    label: "Cotizar un sistema o idea personal a medida",
    description:
      "Cuéntanos qué quieres construir —para tu empresa, emprendimiento o proyecto particular.",
    message:
      "Hola GEMAK, quiero cotizar el desarrollo de un sistema a medida.",
  },
  {
    label: "Agendar una reunión o demo",
    description:
      "Coordinemos una llamada breve para revisar tu proyecto y posibles soluciones.",
    message:
      "Hola GEMAK, me gustaría agendar una reunión o demo para hablar sobre un proyecto.",
  },
  {
    label: "Consultas generales o soporte",
    description:
      "Dudas sobre nuestros servicios, seguimiento o asistencia técnica.",
    message: "Hola GEMAK, tengo una consulta general / solicitud de soporte.",
  },
] as const;

export default function ContactoPage() {
  const activeEmails = getActiveEmails();
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Inicio", url: `${SITE_CONFIG.url}/` },
    { name: "Contacto", url: `${SITE_CONFIG.url}/contacto` },
  ]);

  return (
    <main>
      <JsonLd data={breadcrumbs} />

      {/* Header */}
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
            <span className="font-medium text-ink">Contacto</span>
          </nav>

          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Canales directos
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Hablemos directamente sobre tu proyecto
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-body sm:text-lg">
              Sin formularios eternos ni respuestas automáticas. Escríbenos
              directamente por WhatsApp o correo corporativo y te respondemos
              con claridad sobre alcance, opciones y siguientes pasos.
            </p>
          </div>
        </div>
      </section>

      {/* Contact cards */}
      <section className="bg-surface/60 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* WhatsApp primary card */}
          <div className="rounded-3xl border border-slate-800 bg-obsidian p-7 text-white shadow-xl sm:p-9 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-brand-cyan">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                RESPUESTA MÁS RÁPIDA
              </div>
              <span className="font-mono text-xs text-slate-400">
                {SITE_CONFIG.whatsappDisplay}
              </span>
            </div>

            <h2 className="mt-5 text-2xl font-bold tracking-tight text-white">
              WhatsApp directo de GEMAK
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Elige el motivo que mejor describe lo que necesitas para iniciar
              la conversación con un mensaje listo:
            </p>

            <div className="mt-6 space-y-3">
              {WHATSAPP_INTENTS.map((intent) => (
                <a
                  key={intent.label}
                  href={buildWhatsAppUrl(intent.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition-colors hover:border-brand-bright/60 hover:bg-slate-900"
                >
                  <div>
                    <p className="text-sm font-semibold text-white group-hover:text-brand-cyan">
                      {intent.label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {intent.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-cyan"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Email + Presence */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {activeEmails.map((mailbox) => (
              <div
                key={mailbox.id}
                className="rounded-3xl border border-border-subtle bg-white p-7 shadow-2xs"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-brand">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-ink">
                  {mailbox.label}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-body">
                  {mailbox.description}
                </p>
                <p className="mt-4 rounded-xl border border-border-subtle bg-surface px-4 py-3 font-mono text-sm font-semibold text-ink">
                  {mailbox.address}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={buildMailtoUrl(
                      "Consulta desde gemak.dev",
                      undefined,
                      mailbox.address,
                    )}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-bright"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Enviar correo
                  </a>
                  <CopyEmailButton email={mailbox.address} />
                </div>
              </div>
            ))}

            <div className="rounded-3xl border border-border-subtle bg-white p-7 shadow-2xs">
              <h2 className="text-lg font-bold text-ink">
                Cobertura, horario y presencia oficial
              </h2>
              <ul className="mt-4 space-y-3.5 text-sm text-slate-body">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.coverage}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.hours}</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>
                    Divulgación de seguridad:{" "}
                    <a
                      href="/.well-known/security.txt"
                      className="font-medium text-brand underline-offset-2 hover:underline"
                    >
                      /.well-known/security.txt
                    </a>
                  </span>
                </li>
              </ul>

              {SITE_CONFIG.socials.length > 0 && (
                <div className="mt-5 border-t border-slate-100 pt-5">
                  <p className="font-mono text-[0.7rem] font-semibold tracking-wider text-slate-muted uppercase">
                    Canales oficiales
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SITE_CONFIG.socials.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-blue-200 hover:text-brand"
                      >
                        {social.name} ({social.handle})
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
