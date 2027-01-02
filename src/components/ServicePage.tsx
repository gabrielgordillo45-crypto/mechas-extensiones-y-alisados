import { Check, MapPin, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { trackWhatsAppClick } from "@/lib/analytics";
import { site, type MediaItem, type Service } from "@/lib/site";
import { giselleTitulos } from "@/lib/site";

import { WhatsAppButton } from "./WhatsAppButton";
import { GoogleRatingSummary, ReviewSlider } from "./ReviewSlider";

const SERVICES = [
  { to: "/mechas" as const, label: "Mechas" },
  { to: "/extensiones" as const, label: "Extensiones" },
  { to: "/alisados" as const, label: "Alisados" },
];

function BeforeAfterVideo({ item, serviceName }: { item: MediaItem; serviceName: string }) {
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
    <div
      ref={containerRef}
      className="relative aspect-[9/16] overflow-hidden rounded-[20px] border border-border bg-card shadow-sm"
    >
      {item.poster && (
        <img
          src={item.poster}
          alt={item.alt}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <video
        ref={videoRef}
        src={item.src}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={item.alt}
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
          aria-label={`Reproducir video de ${serviceName}`}
        >
          <span className="flex size-14 items-center justify-center rounded-full border border-primary bg-background/80 text-primary">
            <Play className="ml-1 size-5" fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}

export function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <main className="pb-20 md:pb-0">
        <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <nav className="mb-10 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className={`rounded-full border px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors ${
                  service.to === s.to
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {s.label}
              </Link>
            ))}
          </nav>

          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="eyebrow">{service.name} · Banfield</p>
              <h1 className="mt-5 text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
                {service.headline}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {service.intro}
              </p>
              <ul className="mt-8 space-y-3">
                {service.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm sm:text-base">
                    <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <WhatsAppButton
                  message={service.whatsappMessage}
                  serviceName={service.name}
                  className="w-full sm:w-auto"
                >
                  {service.cta}
                </WhatsAppButton>
                <a
                  href={site.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-5 py-3 text-xs tracking-[0.16em] text-primary uppercase transition-colors hover:border-primary hover:bg-primary/10 sm:text-sm"
                >
                  <MapPin className="size-4" aria-hidden="true" />
                  Ver las 33 reseñas en Google Maps
                </a>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                ★★★★★ 5,0 en Google · Diagnóstico gratuito y presencial.
              </p>
            </div>
            <div className="overflow-hidden rounded-[20px] border border-border bg-card shadow-sm">
              {service.cover ? (
                <img
                  src={service.cover}
                  alt={`Servicio de ${service.name} en GA Estética`}
                  loading="eager"
                  className="aspect-[16/9] w-full object-contain"
                />
              ) : (
                <img
                  src={service.image}
                  alt={`Servicio de ${service.name} en GA Estética`}
                  loading="eager"
                  className="aspect-[16/9] w-full object-contain"
                />
              )}
            </div>
          </div>
        </section>

        {(service.beforeAfter.length > 0 || service.videos.length > 0) && (
          <section className="border-y border-border bg-card/50">
            <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
              <p className="eyebrow text-center">Antes y después</p>
              <h2 className="mt-4 text-center text-3xl sm:text-4xl">
                Resultados reales del servicio
              </h2>
              <div className="mt-10 flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
                {service.beforeAfter.map((item) => (
                  <img
                    key={item.src}
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-80 w-56 shrink-0 rounded-[20px] border border-border object-contain md:w-full"
                  />
                ))}
                {service.videos.map((video) => (
                  <div key={video.src} className="w-56 shrink-0 md:w-full">
                    <BeforeAfterVideo item={video} serviceName={service.name} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <p className="eyebrow text-center">Beneficios</p>
          <h2 className="mt-4 text-center text-3xl sm:text-4xl">Por qué elegir este servicio</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-3 rounded-[20px] border border-border bg-card p-5 shadow-sm transition-transform hover:-translate-y-1"
              >
                <Check className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-sm leading-relaxed">{highlight}</span>
              </div>
            ))}
          </div>
        </section>

        {service.reviews.length > 0 && (
          <ReviewSlider
            reviews={service.reviews}
            title="Experiencias de clientas"
            googleMapsUrl={site.googleReviewsUrl}
          />
        )}

        <section className="border-y border-border bg-card/50">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="eyebrow text-center">Cómo trabajamos</p>
            <h2 className="mt-4 text-center text-3xl sm:text-4xl">
              Diagnóstico primero, resultado después
            </h2>
            <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {service.process.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-[20px] border border-border bg-card p-5 shadow-sm"
                >
                  <span className="text-3xl font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {service.price && (
          <section className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
            <div className="rounded-[20px] border border-primary/40 bg-card p-8 shadow-sm">
              <p className="eyebrow">Precio orientativo</p>
              <h2 className="mt-4 text-3xl sm:text-4xl">{service.price}</h2>
              <p className="mt-4 text-sm text-muted-foreground">
                Confirmamos el valor y el tiempo del turno en el diagnóstico presencial.
              </p>
            </div>
          </section>
        )}

        <section className="mx-auto max-w-3xl px-5 py-16 md:py-24">
          <p className="eyebrow text-center">Preguntas frecuentes</p>
          <h2 className="mt-4 text-center text-3xl sm:text-4xl">Antes de agendar</h2>
          <Accordion type="single" collapsible className="mt-10">
            {service.faqs.map((faq) => (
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

        <section className="mx-auto max-w-6xl px-5 py-16 text-center md:py-24">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-lg text-muted-foreground transition-colors hover:text-primary"
          >
            <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
            {site.address}, {site.region}
          </a>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
            {site.hours}, con turno previo. Escribinos y coordinamos el día y horario que te quede
            mejor.
          </p>
        </section>

        <section className="border-t border-border bg-card/50">
          <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
            <h2 className="text-3xl text-balance sm:text-5xl">Agendá tu diagnóstico gratuito</h2>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              Diagnóstico gratuito y presencial.
            </p>
            <WhatsAppButton
              message={service.whatsappMessage}
              serviceName={service.name}
              className="mt-8"
            >
              {service.cta}
            </WhatsAppButton>
          </div>
        </section>
      </main>

      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(service.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick(service.name)}
        className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-3 text-xs tracking-[0.16em] text-primary-foreground uppercase shadow-gold md:hidden"
        aria-label={`Agendar diagnóstico gratuito de ${service.name} por WhatsApp`}
      >
        WhatsApp
      </a>
    </>
  );
}
