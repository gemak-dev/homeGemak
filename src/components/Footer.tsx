import Link from "next/link";
import { Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/data/site";
import { SYSTEMS } from "@/data/systems";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(SITE_CONFIG.defaultWhatsAppMessage);
  const mailtoHref = buildMailtoUrl("Consulta desde gemak.dev");

  return (
    <footer className="border-t border-slate-800/80 bg-obsidian text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Estudio de desarrollo de software a medida en{" "}
              {SITE_CONFIG.country}. Creamos sistemas claros, rápidos y seguros
              para personas, emprendedores y empresas.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1 font-mono text-[0.7rem] tracking-wider text-slate-400">
              <ShieldCheck
                className="h-3.5 w-3.5 text-brand-cyan"
                aria-hidden="true"
              />
              HTTPS · GEMAK.DEV
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Navegación
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/sistemas"
                  className="transition-colors hover:text-white"
                >
                  Catálogo de sistemas
                </Link>
              </li>
              <li>
                <Link
                  href="/nosotros"
                  className="transition-colors hover:text-white"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="transition-colors hover:text-white"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Soluciones a medida
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SYSTEMS.map((sys) => (
                <li key={sys.slug}>
                  <Link
                    href={`/sistemas/${sys.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {sys.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Contacto directo
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-200 transition-colors hover:text-brand-cyan"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 text-slate-200 transition-colors hover:text-brand-cyan"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.primaryEmail}</span>
                </a>
              </li>
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {social.name}: {social.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.brandName} · Desarrollo de Software ·{" "}
            {SITE_CONFIG.country}
          </p>
          <div className="flex items-center gap-5">
            <a
              href="/.well-known/security.txt"
              className="transition-colors hover:text-slate-300"
            >
              Seguridad (security.txt)
            </a>
            <a
              href="/sitemap.xml"
              className="transition-colors hover:text-slate-300"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
