import { Mail, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";

interface CtaBandProps {
  title?: string;
  description?: string;
  whatsappMessage?: string;
  emailSubject?: string;
}

export function CtaBand({
  title = "¿Tienes una idea o proyecto en mente?",
  description = "Trabajamos tanto con empresas consolidadas como con emprendedores y particulares. Cuéntanos qué quieres construir y te proponemos la mejor ruta para hacerlo realidad.",
  whatsappMessage = SITE_CONFIG.defaultWhatsAppMessage,
  emailSubject = "Consulta sobre desarrollo de sistema a medida",
}: CtaBandProps) {
  const whatsappHref = buildWhatsAppUrl(whatsappMessage);
  const mailtoHref = buildMailtoUrl(emailSubject);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-800 bg-obsidian px-6 py-12 text-white shadow-lg sm:px-12 sm:py-14">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {description}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0950ba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Escribir por WhatsApp
            </a>
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800/80"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {SITE_CONFIG.primaryEmail}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
