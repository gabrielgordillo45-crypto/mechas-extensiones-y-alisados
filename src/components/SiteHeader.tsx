import { Link } from "@tanstack/react-router";

import { services, site } from "@/lib/site";

import { WhatsAppButton } from "./WhatsAppButton";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} — inicio`}>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary font-display text-lg text-primary">
            GA
          </span>
          <span className="font-display text-xl tracking-[0.2em] uppercase">Estética</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Servicios">
          {services.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="text-xs tracking-[0.22em] text-muted-foreground uppercase transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {s.name}
            </Link>
          ))}
        </nav>
        <WhatsAppButton size="sm">Pedir turno</WhatsAppButton>
      </div>
      <nav
        className="flex items-center justify-center gap-6 border-t border-border px-5 py-2.5 md:hidden"
        aria-label="Servicios"
      >
        {services.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="text-[0.68rem] tracking-[0.2em] text-muted-foreground uppercase"
            activeProps={{ className: "text-primary" }}
          >
            {s.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
