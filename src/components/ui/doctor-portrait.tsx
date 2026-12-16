import Image from "next/image";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { Botanical } from "./botanical";

/**
 * Doctor portrait. Shows the real photo when `siteConfig.doctor.portrait` is set,
 * otherwise an elegant, clearly-labelled placeholder (no stock photo pretending to be the doctor).
 */
export function DoctorPortrait({
  locale,
  placeholderLabel,
  priority,
  className,
  sizes = "(min-width: 1024px) 40vw, 90vw",
}: {
  locale: Locale;
  placeholderLabel: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const { portrait, name, title } = siteConfig.doctor;
  const alt = `${name[locale]} — ${title[locale]}`;

  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush-soft", className)}>
      {portrait ? (
        <Image src={portrait} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={`${alt} (${placeholderLabel})`}
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-blush-soft via-[#f3e2db] to-blush"
        >
          <Botanical className="absolute -bottom-6 -end-6 h-[70%] text-rose/25" />
          <Botanical className="absolute -top-10 -start-10 h-1/2 rotate-180 text-sage-deep/15" />
          <span className="relative font-serif text-[clamp(4rem,10vw,7rem)] leading-none text-rose/70">
            {initials(siteConfig.doctor.shortName.fr)}
          </span>
          <span className="relative mt-5 rounded-full border border-rose/25 bg-ivory/60 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-rose rtl:tracking-normal">
            {placeholderLabel}
          </span>
        </div>
      )}
    </div>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
