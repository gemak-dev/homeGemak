import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      aria-label="GEMAK — Ir al inicio"
    >
      <img
        src="/assets/favicon.svg"
        alt=""
        aria-hidden="true"
        width={34}
        height={34}
        className="h-8.5 w-8.5 rounded-lg shadow-xs ring-1 ring-slate-900/10 transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.05rem] font-extrabold tracking-[0.14em] ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          GEMAK
        </span>
        <span
          className={`mt-0.5 text-[0.6rem] font-semibold tracking-[0.2em] uppercase ${
            isDark ? "text-slate-400" : "text-slate-muted"
          }`}
        >
          SOFTWARE
        </span>
      </span>
    </Link>
  );
}
