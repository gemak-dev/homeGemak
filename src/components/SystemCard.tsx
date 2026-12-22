import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Globe,
  Layers,
  MessageCircle,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import type { SystemIconKey, SystemSolution } from "@/data/systems";
import { buildWhatsAppUrl } from "@/lib/contact";

const ICONS: Record<SystemIconKey, typeof Layers> = {
  layers: Layers,
  calendar: Calendar,
  users: Users,
  truck: Truck,
  globe: Globe,
  sparkles: Sparkles,
};

interface SystemCardProps {
  system: SystemSolution;
  showQuoteButton?: boolean;
}

export function SystemCard({
  system,
  showQuoteButton = false,
}: SystemCardProps) {
  const Icon = ICONS[system.icon];
  const deliveryLabel =
    system.deliveryType === "a-medida" ? "A medida" : "Producto propio";
  const whatsappHref = buildWhatsAppUrl(system.whatsappPrompt);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/[0.04]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-brand-cyan shadow-xs ring-1 ring-slate-900/5">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[0.68rem] font-medium text-slate-body">
            {system.category}
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-[0.68rem] font-semibold text-brand">
            {deliveryLabel}
          </span>
        </div>
      </div>

      <h3 className="mt-5 text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-brand">
        <Link
          href={`/sistemas/${system.slug}`}
          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          {system.shortTitle}
        </Link>
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-slate-body">
        {system.summary}
      </p>

      <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-body">
        {system.modules.slice(0, 3).map((mod) => (
          <li key={mod} className="flex items-start gap-2">
            <Check
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
              aria-hidden="true"
            />
            <span>{mod}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <Link
          href={`/sistemas/${system.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-bright"
        >
          Ver solución completa
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        {showQuoteButton && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-brand"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Cotizar
          </a>
        )}
      </div>
    </article>
  );
}
