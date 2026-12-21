import Link from "next/link";
import { ArrowLeft, LayoutGrid } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-obsidian p-3 shadow-md">
        <img
          src="/assets/favicon.svg"
          alt="GEMAK"
          width={40}
          height={40}
          className="h-10 w-10"
        />
      </div>
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand uppercase">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Esta página no existe en GEMAK
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-slate-body">
        La ruta solicitada no está disponible o fue movida. Puedes regresar al
        inicio o explorar nuestro catálogo de soluciones a medida.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-bright"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Volver al inicio
        </Link>
        <Link
          href="/sistemas"
          className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-slate-50"
        >
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          Ver catálogo de sistemas
        </Link>
      </div>
    </main>
  );
}
