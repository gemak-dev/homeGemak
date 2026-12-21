import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { SystemCatalogClient } from "@/components/SystemCatalogClient";
import { SITE_CONFIG } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Catálogo de Sistemas a Medida",
  description:
    "Explora las soluciones de software a la medida que diseñamos en GEMAK para empresas, emprendedores y particulares en República Dominicana: ERP, reservas, CRM, logística, e-commerce y automatización con IA.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/sistemas`,
  },
  openGraph: {
    title: "Catálogo de Sistemas a Medida | GEMAK",
    description:
      "Soluciones digitales diseñadas y construidas a la medida en República Dominicana.",
    url: `${SITE_CONFIG.url}/sistemas`,
  },
};

export default function SistemasPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Inicio", url: `${SITE_CONFIG.url}/` },
    { name: "Sistemas", url: `${SITE_CONFIG.url}/sistemas` },
  ]);

  return (
    <main>
      <JsonLd data={breadcrumbs} />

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
            <span className="font-medium text-ink">Sistemas</span>
          </nav>

          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Catálogo de soluciones
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Sistemas construidos a la medida de tu proyecto
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-body sm:text-lg">
              Todas las soluciones de este catálogo se diseñan y desarrollan{" "}
              <strong className="font-semibold text-ink">
                a la medida de cada cliente
              </strong>{" "}
              —tanto para empresas y comercios como para emprendedores o
              proyectos particulares. Selecciona cualquiera para ver sus módulos
              personalizables, beneficios y cómo podemos adaptarla a lo que
              necesitas.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface/60 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SystemCatalogClient />
        </div>
      </section>

      <CtaBand
        title="¿Tienes otra idea o necesitas un sistema diferente?"
        description="No hace falta ser una gran empresa ni encajar en una categoría fija. Si eres un particular o negocio con un proyecto distinto, cuéntanos tu idea por WhatsApp o correo y lo diseñamos desde cero."
        whatsappMessage="Hola GEMAK, tengo una idea para un sistema personalizado fuera del catálogo y me gustaría cotizarla."
        emailSubject="Consulta de proyecto de software personalizado"
      />
    </main>
  );
}
