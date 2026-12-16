"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { localeCookie, localeMeta, locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const target = locales.find((l) => l !== locale) ?? locale;
  const rest = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "");
  const href = `/${target}${rest}`;

  return (
    <Link
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={label}
      title={label}
      onClick={() => {
        document.cookie = `${localeCookie}=${target}; path=/; max-age=31536000; samesite=lax`;
      }}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line px-3.5 text-sm sm:px-4 text-charcoal transition-colors hover:border-charcoal/40 hover:bg-white/60"
    >
      <Languages className="size-4 text-sage-deep max-[380px]:hidden" aria-hidden="true" />
      <span className={target === "ar" ? "font-[family-name:var(--font-plex-arabic)] text-[0.95rem]" : ""}>
        {localeMeta[target].label}
      </span>
    </Link>
  );
}
