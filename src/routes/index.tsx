import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, MapPin } from "lucide-react";

import { WhatsAppButton } from "@/components/WhatsAppButton";
import { GoogleRatingSummary, ReviewSlider } from "@/components/ReviewSlider";
import heroImage from "@/assets/media/hero.jpg";
import giselleImage from "@/assets/media/giselle.jpg";
import giselleProcessImage from "@/assets/media/giselle-2.jpg";
import localOneImage from "@/assets/media/local-1.jpg";
import localTwoImage from "@/assets/media/local-2.jpg";
import { allReviews, pageMeta, services, site } from "@/lib/site";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "GA Estética | Mechas, extensiones y alisados en Banfield",
      "Estética de cabello en Banfield especializada en mechas, extensiones y alisados. Pedí tu turno por WhatsApp.",
    ),
  }),
  component: Index,
});

const reasons = [
  {
    title: "Especialización",
    text: "Nos dedicamos a tres cosas y las hacemos muy bien: mechas, extensiones y alisados.",
  },
  {
    title: "Diagnóstico previo",
    text: "Antes de cada trabajo evaluamos tu pelo para elegir la técnica y cuidar su salud.",
  },
  {
    title: "Atención personalizada",
    text: "Turnos con tiempo, sin apuro, y un resultado pensado para vos.",
  },
];

function Index() {
  return (
    <main>
      <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,var(--primary)_0%,transparent_28%)] opacity-10" />
        <img
          src={heroImage}
          alt="Interior de GA Estética"
          className="absolute inset-0 -z-20 size-full object-cover opacity-25"
          fetchPriority="high"
        />
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Estética de cabello · Banfield</p>
            <h1 className="mt-6 text-5xl leading-[1.02] text-balance sm:text-6xl lg:text-7xl">
              El pelo que querés, <span className="text-gold-gradient italic">hecho con oficio</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              En {site.name} nos especializamos en mechas, extensiones y alisados. Un salón donde cada
              trabajo se diseña a tu medida.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <WhatsAppButton>Pedir turno por WhatsApp</WhatsAppButton>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 border border-border px-7 py-4 text-xs tracking-[0.18em] uppercase transition-colors hover:border-primary hover:text-primary sm:text-sm"
              >
                Ver servicios
              </a>
            </div>
            <GoogleRatingSummary />
          </div>
        </div>
      </section>

      <section id="servicios" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-16 md:py-24">
        <div className="text-center">
          <p className="eyebrow">Nuestras especialidades</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">Tres servicios, un mismo nivel de detalle</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {services.map((s) => (
            <Link key={s.to} to={s.to} className="group block border border-border bg-card">
              <div className="p-6">
                <h3 className="text-3xl">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-primary uppercase">
                  Ver más
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <img
            src={giselleImage}
            alt="Giselle Alcoba"
            width={1024}
            height={1024}
            loading="lazy"
            className="mx-auto aspect-square w-full max-w-md object-cover"
          />
          <div>
            <p className="eyebrow">Giselle Alcoba</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">Especialista en cabello</h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
              Giselle Alcoba tiene más de 8 años de experiencia y está certificada en microring,
              balayage, alisados, tratamientos, color y corte.
            </p>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80"
            >
              <Instagram className="size-4" aria-hidden="true" />
              @ga.esteticaa
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div className="grid gap-10">
            {reasons.map((r, i) => (
              <div key={r.title}>
                <span className="text-gold-gradient font-display text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-2xl">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
          <img
            src={giselleProcessImage}
            alt="Giselle trabajando en el proceso de atención"
            width={759}
            height={1344}
            loading="lazy"
            className="mx-auto max-h-[34rem] w-full max-w-md object-cover"
          />
        </div>
      </section>

      <ReviewSlider reviews={allReviews} title="Experiencias de nuestras clientas" />

      <section className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
        <p className="eyebrow">Visitanos</p>
        <h2 className="mt-4 text-4xl text-balance sm:text-5xl">Te esperamos en Banfield</h2>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-lg text-muted-foreground transition-colors hover:text-primary"
        >
          <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
          {site.address}, {site.region}
        </a>
        <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
          {site.hours}, con turno previo. Escribinos y coordinamos el día y horario que te quede
          mejor.
        </p>
        <WhatsAppButton className="mt-8">Pedir turno por WhatsApp</WhatsAppButton>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-16 md:grid-cols-2 md:py-20">
          <img
            src={localOneImage}
            alt="Interior del salón GA Estética"
            width={1200}
            height={1600}
            loading="lazy"
            className="aspect-[3/4] w-full object-cover"
          />
          <img
            src={localTwoImage}
            alt="Espacio de trabajo de GA Estética"
            width={1200}
            height={1600}
            loading="lazy"
            className="aspect-[3/4] w-full object-cover"
          />
        </div>
      </section>
    </main>
  );
}
