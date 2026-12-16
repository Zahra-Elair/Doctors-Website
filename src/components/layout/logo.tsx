import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

export function Logo({ locale, light, className }: { locale: Locale; light?: boolean; className?: string }) {
  const { shortName, title } = siteConfig.doctor;
  return (
    <Link href={`/${locale}`} className={cn("group flex items-center gap-3", className)} aria-label={siteConfig.doctor.name[locale]}>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-full border font-serif text-lg transition-colors",
          light ? "border-ivory/30 text-ivory" : "border-rose/30 bg-blush-soft text-rose group-hover:bg-blush",
        )}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path d="M12 21V11" />
          <path d="M12 15c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6Z" />
          <path d="M12 12c0-3.5 2.5-6.5 6-6.5 0 3.5-2.5 6.5-6 6.5Z" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className={cn("whitespace-nowrap font-serif text-lg font-medium sm:text-xl", light ? "text-ivory" : "text-charcoal")}>
          {locale === "ar" ? `د. ${shortName.ar}` : `Dr ${shortName.fr}`}
        </span>
        <span className={cn("hidden text-[0.7rem] uppercase tracking-[0.16em] min-[420px]:block rtl:tracking-normal rtl:text-xs", light ? "text-ivory/60" : "text-muted")}>
          {title[locale]}
        </span>
      </span>
    </Link>
  );
}
