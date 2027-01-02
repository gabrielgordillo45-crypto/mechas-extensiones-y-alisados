import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { site, type ReviewItem } from "@/lib/site";

export function GoogleRatingSummary() {
  return (
    <p className="mt-5 text-sm text-muted-foreground">
      5,0 en Google · 33 opiniones.{" "}
      <a
        href={site.googleReviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
      >
        Ver todas y cómo llegar
      </a>
    </p>
  );
}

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

export function ReviewSlider({
  reviews,
  title,
  eyebrow = "Reseñas",
  googleMapsUrl,
}: {
  reviews: ReviewItem[];
  title: string;
  eyebrow?: string;
  googleMapsUrl?: string;
}) {
  const reducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const maxIndex = Math.max(0, reviews.length - visibleCount);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const update = () => setVisibleCount(mediaQuery.matches ? 3 : 1);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    setActiveIndex((index) => Math.min(index, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (reducedMotion || paused || reviews.length <= visibleCount) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index >= maxIndex ? 0 : index + 1));
    }, 5000);

    return () => window.clearInterval(timer);
  }, [maxIndex, paused, reducedMotion, reviews.length, visibleCount]);

  if (reviews.length === 0) return null;

  const move = (direction: number) => {
    setActiveIndex((index) => {
      if (direction > 0) return index >= maxIndex ? 0 : index + 1;
      return index <= 0 ? maxIndex : index - 1;
    });
  };

  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="eyebrow text-center">{eyebrow}</p>
        <h2 className="mt-4 text-center text-3xl sm:text-4xl">{title}</h2>
        <div className="mt-4 text-center">
          <GoogleRatingSummary />
        </div>

        <div
          className="relative mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
          onTouchStart={(event) => {
            setPaused(true);
            touchStart.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const end = event.changedTouches[0]?.clientX ?? touchStart.current;
            if (touchStart.current !== null && end !== null) {
              const distance = end - touchStart.current;
              if (Math.abs(distance) > 45) move(distance > 0 ? -1 : 1);
            }
            touchStart.current = null;
            setPaused(false);
          }}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 motion-reduce:transition-none"
              style={{
                transform: `translateX(-${activeIndex * (100 / visibleCount)}%)`,
              }}
            >
              {reviews.map((review) => (
                <article key={review.src} className="min-w-0 shrink-0 basis-full px-2 md:basis-1/3">
                  <div className="flex h-[22rem] items-center justify-center rounded-[20px] border border-border bg-white p-3 shadow-sm">
                    <img
                      src={review.src}
                      alt={review.alt}
                      width={720}
                      height={1280}
                      loading="lazy"
                      className="size-full object-contain"
                    />
                  </div>
                  <p className="mt-3 text-center text-xs tracking-widest text-muted-foreground uppercase">
                    {review.source === "google" ? "Google" : "WhatsApp"}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {reviews.length > visibleCount && (
            <>
              <button
                type="button"
                onClick={() => move(-1)}
                className="absolute top-1/2 left-0 flex size-10 -translate-y-1/2 items-center justify-center bg-background/90 text-primary shadow-md"
                aria-label="Mostrar reseñas anteriores"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                className="absolute top-1/2 right-0 flex size-10 -translate-y-1/2 items-center justify-center bg-background/90 text-primary shadow-md"
                aria-label="Mostrar reseñas siguientes"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </div>

        {googleMapsUrl && (
          <div className="mt-8 flex justify-center">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-xs tracking-[0.16em] text-primary uppercase transition-colors hover:border-primary hover:bg-primary/10 sm:w-auto sm:text-sm"
            >
              <MapPin className="size-4" aria-hidden="true" />
              Ver las 33 reseñas en Google Maps
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
