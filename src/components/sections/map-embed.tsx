import { MapPin, Navigation } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { directionsHref, mapEmbedSrc } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { Botanical } from "@/components/ui/botanical";

export function MapEmbed({
  locale,
  title,
  pendingText,
  directionsLabel,
  className,
}: {
  locale: Locale;
  title: string;
  pendingText: string;
  directionsLabel: string;
  className?: string;
}) {
  const src = mapEmbedSrc(locale);
  const directions = directionsHref();

  return (
    <div className={cn("relative min-h-80 overflow-hidden rounded-3xl border border-line bg-beige", className)}>
      {src ? (
        <>
          <iframe
            src={src}
            title={title}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[10%]"
            allowFullScreen
          />
          {directions && (
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2.5 text-sm font-medium text-charcoal shadow-lift hover:bg-white"
            >
              <Navigation className="size-4" aria-hidden="true" />
              {directionsLabel}
            </a>
          )}
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          <svg aria-hidden="true" className="absolute inset-0 size-full text-sand" preserveAspectRatio="none">
            <defs>
              <pattern id="map-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M44 0H0v44" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#map-grid)" />
          </svg>
          <Botanical className="absolute -bottom-8 end-4 h-48 text-sage/40" />
          <span className="relative grid size-14 place-items-center rounded-full bg-ivory text-rose shadow-soft">
            <MapPin className="size-6" aria-hidden="true" />
          </span>
          <p className="relative mt-4 max-w-xs text-muted">{pendingText}</p>
        </div>
      )}
    </div>
  );
}
