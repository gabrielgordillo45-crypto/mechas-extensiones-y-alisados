import { Check, MapPin, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { trackWhatsAppClick } from "@/lib/analytics";
import { site, type MediaItem, type Service } from "@/lib/site";

import { WhatsAppButton } from "./WhatsAppButton";
import { GoogleRatingSummary, ReviewSlider } from "./ReviewSlider";

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return reducedMotion;
}

export function BeforeAfterVideo({ item, serviceName }: { item: MediaItem; serviceName: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { rootMargin: "200px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (visible && (!reducedMotion || manualPlay)) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [manualPlay, reducedMotion, visible]);

  return (
    <div ref={containerRef} className="relative aspect-[9/16] overflow-hidden bg-card">
      {item.poster && (
        <img
          src={item.poster}
          alt={item.alt}
          width={720}
          height={1280}
          loading="lazy"
          className={`absolute inset-0 size-full object-cover ${reducedMotion && !manualPlay ? "" : "hidden"}`}
        />
      )}
      <video
        ref={videoRef}
        src={visible ? item.src : undefined}
        poster={item.poster}
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload={visible ? "metadata" : "none"}
        aria-label={item.alt}
        className={`size-full object-cover ${reducedMotion && !manualPlay ? "hidden" : ""}`}
      />
      {reducedMotion && !manualPlay && (
        <button
          type="button"
          onClick={() => setManualPlay(true)}
          className="absolute inset-0 flex items-center justify-center bg-background/20"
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
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-16 md:py-20">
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
            <div className="mt-10">
              <WhatsAppButton
                message={service.whatsappMessage}
                serviceName={service.name}
                className="w-full sm:w-auto"
              >
                {service.cta}
              </WhatsAppButton>
              <GoogleRatingSummary />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <img
              src={service.image}
              alt={`Servicio de ${service.name} en GA Estética`}
              width={1200}
              height={1600}
              loading="eager"
              className="aspect-[4/5] w-full object-cover"
            />
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {site.address}
            </a>
              <p className="text-sm text-muted-foreground">Diagnóstico gratuito y presencial.</p>
          </div>
        </section>

        {(service.beforeAfter.length > 0 || service.videos.length > 0) && (
          <section className="border-y border-border bg-card">
            <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
              <p className="eyebrow text-center">Antes y después</p>
              <h2 className="mt-4 text-center text-3xl sm:text-4xl">
                Resultados reales del servicio
              </h2>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {service.beforeAfter.map((item) => (
                  <img
                    key={item.src}
                    src={item.src}
                    alt={item.alt}
                    width={1600}
                    height={1069}
                    loading="lazy"
                    className="h-full min-h-96 w-full object-contain"
                  />
                ))}
                {service.videos.map((video) => (
                  <BeforeAfterVideo key={video.src} item={video} serviceName={service.name} />
                ))}
              </div>
            </div>
          </section>
        )}

        {service.testimonials?.length > 0 && (
          <section className="border-y border-border bg-card">
            <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
              <p className="eyebrow text-center">Lo que nos mandan nuestras clientas</p>
              <h2 className="mt-4 text-center text-3xl sm:text-4xl">Videos de clientas</h2>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {service.testimonials.map((video) => (
                  <BeforeAfterVideo key={video.src} item={video} serviceName={service.name} />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="eyebrow">El problema</p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.problem}
            </p>
          </div>
          <div>
            <p className="eyebrow">Cómo lo resolvemos</p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.solution}
            </p>
          </div>
        </section>

        {service.reviews.length > 0 && (
          <ReviewSlider
            reviews={service.reviews}
            title={
              service.to === "/extensiones"
                ? "Opiniones de GA Estética"
                : "Experiencias de clientas"
            }
          />
        )}

        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <p className="eyebrow">Cómo trabajamos</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">Diagnóstico primero, resultado después</h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {service.process.map((step, index) => (
                <li key={step.title}>
                  <span className="text-gold-gradient font-display text-5xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {service.price && (
          <section className="mx-auto max-w-3xl px-5 py-16 text-center md:py-20">
            <p className="eyebrow">Precio orientativo</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">{service.price}</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Confirmamos el valor y el tiempo del turno en el diagnóstico presencial.
            </p>
          </section>
        )}

        <section className="mx-auto max-w-3xl px-5 py-16 md:py-20">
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

        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-20">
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
        className="fixed right-4 bottom-4 z-50 flex items-center gap-2 bg-gold-gradient px-5 py-3 text-xs tracking-[0.16em] text-primary-foreground uppercase shadow-gold md:hidden"
        aria-label={`Agendar diagnóstico gratuito de ${service.name} por WhatsApp`}
      >
        Agendá tu diagnóstico gratuito
      </a>
    </>
  );
}
