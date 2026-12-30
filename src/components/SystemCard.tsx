import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Globe,
  Layers,
  MessageCircle,
  Truck,
  Users,
  Workflow,
} from "lucide-react";
import type { SystemIconKey, SystemSolution } from "@/data/systems";
import { buildWhatsAppUrl } from "@/lib/contact";

const ICONS: Record<SystemIconKey, typeof Layers> = {
  layers: Layers,
  calendar: Calendar,
  users: Users,
  truck: Truck,
  globe: Globe,
  workflow: Workflow,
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
  const whatsappHref = buildWhatsAppUrl(system.whatsappPrompt);

  return (
    <article className="group flex h-full flex-col rounded-xl border border-border-subtle bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md hover:shadow-slate-900/[0.04]">
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-muted">
          <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
          <span>{system.category}</span>
        </div>

        {system.deliveryType === "producto-propio" && (
          <span className="text-xs font-semibold text-brand">
            Producto propio
          </span>
        )}
      </div>

      <h3 className="mt-4 text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-brand">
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
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
              aria-hidden="true"
            />
            <span>{mod}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <Link
          href={`/sistemas/${system.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-[#0950ba]"
        >
          Ver solución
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-slate-300 hover:bg-slate-100"
          >
            <MessageCircle className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            Cotizar
          </a>
        )}
      </div>
    </article>
  );
}
