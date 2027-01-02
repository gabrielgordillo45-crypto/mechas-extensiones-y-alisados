import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, MapPin, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { WhatsAppButton } from "@/components/WhatsAppButton";
import { GoogleRatingSummary, ReviewSlider } from "@/components/ReviewSlider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImage from "@/assets/media/hero.jpg";
import giselleImage from "@/assets/media/giselle.jpg";
import { giselleTitulos } from "@/lib/site";
import { allReviews, home, pageMeta, services, site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "GA Estética | Mechas, extensiones y alisados en Banfield",
      "Estética de cabello en Banfield especializada en mechas, extensiones y alisados. Pedí tu turno por WhatsApp.",
    ),
  }),
  component: Index,
});

const SERVICES = [
  { to: "/mechas" as const, label: "Mechas" },
  { to: "/extensiones" as const, label: "Extensiones" },
  { to: "/alisados" as const, label: "Alisados" },
];

const homeFaqs = [
  "¿El diagnóstico tiene costo?",
  "¿Cuánto dura el alisado?",
  "¿Cada cuánto tengo que hacer el retoque?",
  "¿Puedo lavar, peinar y teñir las extensiones?",
]
  .map((q) => {
    for (const service of services) {
      const faq = service.faqs.find((f) => f.q === q);
      if (faq) return faq;
    }
    return null;
  })
  .filter((faq): faq is { q: string; a: string } => faq !== null);

function Index() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [needsPlay, setNeedsPlay] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;
        if (entry?.isIntersecting) {
          video.muted = true;
          void video.play().catch(() => setNeedsPlay(true));
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,var(--primary)_0%,transparent_30%)] opacity-15" />
        <img
          src={heroImage}
          alt="Interior de GA Estética"
          className="absolute inset-0 -z-20 size-full object-cover opacity-20"
          fetchPriority="high"
        />
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Estética de cabello · Banfield</p>
            <h1 className="mt-6 text-5xl leading-[1.02] text-balance sm:text-6xl lg:text-7xl">
              {home.title}
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {home.subtitle}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <WhatsAppButton message={home.whatsappMessage}>{home.cta}</WhatsAppButton>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-4 text-xs tracking-[0.18em] uppercase transition-colors hover:border-primary hover:text-primary sm:text-sm"
              >
                Ver servicios
              </a>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="text-primary">★★★★★</span>
              <span>5,0 en Google · 33 opiniones</span>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-16 md:py-24">
        <div className="text-center">
          <p className="eyebrow">Nuestras especialidades</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">Tres servicios, un mismo nivel de detalle</h2>
        </div>
        <nav className="mt-10 flex flex-wrap justify-center gap-2">
          {SERVICES.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="rounded-full border border-border px-5 py-2 text-xs tracking-[0.16em] uppercase text-muted-foreground transition-colors hover:border-primary hover:text-primary sm:text-sm"
            >
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="group block overflow-hidden rounded-[20px] border border-border bg-card shadow-sm transition-transform hover:-translate-y-1"
            >
              {s.cover && (
                <img
                  src={s.cover}
                  alt={`Servicio de ${s.name} en GA Estética`}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-contain"
                />
              )}
              <div className="p-6">
                <h3 className="text-2xl font-semibold">{s.cardTitle ?? s.name}</h3>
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

      <section className="border-y border-border bg-card/50">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <p className="eyebrow text-center">Antes y después</p>
          <h2 className="mt-4 text-center text-3xl sm:text-4xl">Resultados reales del servicio</h2>
          <div className="mt-10 flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
            {services.map((service) => {
              const video = service.videos[0];
              if (!video) return null;
              return (
                <div key={service.to} className="w-56 shrink-0 md:w-full">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] border border-border bg-card shadow-sm">
                    {video.poster && (
                      <img
                        src={video.poster}
                        alt={video.alt}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover"
                      />
                    )}
                    <video
                      src={video.src}
                      poster={video.poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={video.alt}
                      className="size-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <img
            src={giselleImage}
            alt="Giselle Alcoba"
            width={1024}
            height={1024}
            loading="lazy"
            className="mx-auto aspect-square w-full max-w-md rounded-[20px] object-cover shadow-sm"
          />
          <div>
            <p className="eyebrow">Giselle Alcoba</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">Especialista en cabello</h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
              Giselle Alcoba tiene más de 8 años de experiencia y está certificada en microring,
              balayage, alisados, tratamientos, color y corte.
            </p>
            <div
              ref={containerRef}
              className="mt-8 overflow-hidden rounded-[20px] border border-border bg-card shadow-sm"
            >
              <div className="relative aspect-[16/9]">
                <video
                  ref={videoRef}
                  src={giselleTitulos}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Formación y certificaciones de Giselle Alcoba"
                  className="size-full object-cover"
                />
                {needsPlay && (
                  <button
                    type="button"
                    onClick={() => {
                      void videoRef.current?.play();
                      setNeedsPlay(false);
                    }}
                    className="absolute inset-0 flex items-center justify-center bg-background/30"
                    aria-label="Reproducir video de formación"
                  >
                    <span className="flex size-14 items-center justify-center rounded-full border border-primary bg-background/80 text-primary">
                      <Play className="ml-1 size-5" fill="currentColor" aria-hidden="true" />
                    </span>
                  </button>
                )}
              </div>
              <p className="px-5 py-3 text-sm font-medium text-muted-foreground">
                Formación y certificaciones
              </p>
            </div>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80"
            >
              <Instagram className="size-4" aria-hidden="true" />
              @ga.esteticaa
            </a>
          </div>
        </div>
      </section>

      <ReviewSlider
        reviews={allReviews}
        title="Experiencias de nuestras clientas"
        googleMapsUrl={site.googleReviewsUrl}
      />

      <section className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
        <p className="eyebrow text-center">Preguntas frecuentes</p>
        <h2 className="mt-4 text-center text-3xl sm:text-4xl">Antes de agendar</h2>
        <Accordion type="single" collapsible className="mt-10">
          {homeFaqs.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q}>
              <AccordionTrigger className="text-left font-display text-lg font-normal sm:text-xl">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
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
          <WhatsAppButton message={home.whatsappMessage} className="mt-8">
            {home.cta}
          </WhatsAppButton>
        </div>
      </section>
    </main>
  );
}
