import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface AutoVideoProps {
  src: string;
  poster?: string;
  alt: string;
  className?: string;
  playLabel?: string;
}

export function AutoVideo({
  src,
  poster,
  alt,
  className = "",
  playLabel = "Reproducir video",
}: AutoVideoProps) {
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
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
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
          aria-label={playLabel}
        >
          <span className="flex size-14 items-center justify-center rounded-full border border-primary bg-background/80 text-primary">
            <Play className="ml-1 size-5" fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
