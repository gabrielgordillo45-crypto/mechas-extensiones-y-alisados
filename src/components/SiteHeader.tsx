import { Link, useRouterState } from "@tanstack/react-router";

import logo from "@/assets/media/logo.png";
import { services, site } from "@/lib/site";

import { WhatsAppButton } from "./WhatsAppButton";

export function SiteHeader() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const isLanding = ["/mechas", "/extensiones", "/alisados"].includes(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} — inicio`}>
          <img
            src={logo}
            alt="GA Estética"
            width={1600}
            height={874}
            className="h-12 w-auto object-contain"
          />
        </Link>
        {!isLanding && (
          <>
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
            <WhatsAppButton
              size="sm"
              message="Hola GA Estética, quiero agendar un diagnóstico gratuito."
            >
              Agendá tu diagnóstico
            </WhatsAppButton>
          </>
        )}
      </div>
      {!isLanding && (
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
      )}
    </header>
  );
}
