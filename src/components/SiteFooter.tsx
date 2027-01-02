import { Link, useRouterState } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";

import { services, site } from "@/lib/site";

import { WhatsAppButton } from "./WhatsAppButton";

export function SiteFooter() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const isLanding = ["/mechas", "/extensiones", "/alisados"].includes(pathname);

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl tracking-[0.2em] uppercase">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">{site.tagline}.</p>
        </div>
        {!isLanding && (
          <div>
            <p className="eyebrow">Servicios</p>
            <ul className="mt-4 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.to}>
                  <Link
                    to={s.to}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <p className="eyebrow">Dónde estamos</p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-start gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              {site.address}, {site.region}
            </span>
          </a>
          <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
            <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            {site.hours}
          </p>
          {!isLanding && (
            <WhatsAppButton
              size="sm"
              className="mt-5"
              message="Hola GA Estética, quiero agendar un diagnóstico gratuito."
            >
              Escribinos
            </WhatsAppButton>
          )}
        </div>
      </div>
      <div className="border-t border-border px-5 py-5 text-center text-xs tracking-widest text-muted-foreground">
        © {new Date().getFullYear()} {site.name} · Banfield
      </div>
    </footer>
  );
}
