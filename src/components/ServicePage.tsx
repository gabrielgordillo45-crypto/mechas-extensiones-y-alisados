import { Check, MapPin } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site, type Service } from "@/lib/site";

import { WhatsAppButton } from "./WhatsAppButton";

export function ServicePage({ service }: { service: Service }) {
  return (
    <main>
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
            {service.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm sm:text-base">
                <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton message={service.whatsappMessage}>{service.cta}</WhatsAppButton>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {site.address}
            </a>
          </div>
        </div>
        <div className="relative">
          <div
            className="absolute -inset-3 translate-x-5 translate-y-5 border border-primary/40"
            aria-hidden="true"
          />
          <img
            src={service.image}
            alt={service.imageAlt}
            width={1152}
            height={1440}
            fetchPriority="high"
            className="relative aspect-[4/5] w-full object-cover"
          />
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="eyebrow">Cómo trabajamos</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Tu turno, paso a paso</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, i) => (
              <li key={step.title}>
                <span className="text-gold-gradient font-display text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 md:py-20">
        <p className="eyebrow text-center">Preguntas frecuentes</p>
        <h2 className="mt-4 text-center text-3xl sm:text-4xl">Lo que más nos consultan</h2>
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
          <h2 className="text-3xl text-balance sm:text-5xl">
            Reservá tu turno de <span className="text-gold-gradient">{service.name.toLowerCase()}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Escribinos por WhatsApp con una foto de tu pelo y te respondemos con el presupuesto y los
            turnos disponibles.
          </p>
          <WhatsAppButton message={service.whatsappMessage} className="mt-8">
            {service.cta}
          </WhatsAppButton>
        </div>
      </section>
    </main>
  );
}
