"use client";

import { useState } from "react";
import { SystemCard } from "@/components/SystemCard";
import {
  SYSTEM_CATEGORIES,
  filterSystemsByCategory,
  type SystemCategory,
} from "@/data/systems";

const FILTER_OPTIONS: Array<SystemCategory | "Todas"> = [
  "Todas",
  ...SYSTEM_CATEGORIES,
];

export function SystemCatalogClient() {
  const [selected, setSelected] = useState<SystemCategory | "Todas">("Todas");
  const visibleSystems = filterSystemsByCategory(selected);

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Filtrar sistemas por categoría"
          className="flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((category) => {
            const active = selected === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  active
                    ? "bg-obsidian text-white shadow-xs"
                    : "border border-border-subtle bg-white text-slate-body hover:border-blue-200 hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-slate-muted">
          Mostrando{" "}
          <span className="font-semibold text-ink">{visibleSystems.length}</span>{" "}
          {visibleSystems.length === 1 ? "solución" : "soluciones"}
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleSystems.map((system) => (
          <SystemCard key={system.slug} system={system} showQuoteButton />
        ))}
      </div>
    </div>
  );
}
