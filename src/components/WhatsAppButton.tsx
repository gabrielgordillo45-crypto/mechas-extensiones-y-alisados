import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { trackWhatsAppClick } from "@/lib/analytics";
import { waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

interface Props {
  message?: string;
  children: ReactNode;
  className?: string;
  size?: "sm" | "lg";
  serviceName?: string;
}

export function WhatsAppButton({
  message,
  children,
  className,
  size = "lg",
  serviceName = "Inicio",
}: Props) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(serviceName)}
      className={cn(
        "bg-gold-gradient inline-flex items-center justify-center gap-2 rounded-full font-normal tracking-[0.18em] text-primary-foreground uppercase transition-all hover:brightness-110 hover:shadow-gold focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        size === "lg" ? "px-7 py-4 text-xs sm:text-sm" : "px-4 py-2.5 text-[0.68rem]",
        className,
      )}
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
      {children}
    </a>
  );
}
