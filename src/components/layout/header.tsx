"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarHeart, Menu, Phone, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";

export interface HeaderProps {
  locale: Locale;
  logo: React.ReactNode;
  links: { href: string; label: string }[];
  appointmentHref: string;
  telHref: string | null;
  labels: {
    bookAppointment: string;
    openMenu: string;
    closeMenu: string;
    mainNavigation: string;
    call: string;
    switchLanguage: string;
  };
}

export function Header({ locale, logo, links, appointmentHref, telHref, labels }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === `/${locale}` ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-500",
        // No backdrop-filter while the menu is open: it would become the containing block of the fixed panel.
        open
          ? "bg-ivory shadow-[0_1px_0_var(--color-line)]"
          : scrolled
            ? "bg-ivory/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl"
            : "bg-ivory/0",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {logo}

        <nav aria-label={labels.mainNavigation} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[0.95rem] transition-colors hover:text-charcoal",
                    isActive(link.href) ? "text-charcoal" : "text-muted",
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-4 -bottom-0.5 h-px origin-center bg-rose transition-transform duration-300",
                      isActive(link.href) ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={labels.switchLanguage} />
          <Link href={appointmentHref} className={buttonClasses("primary", "max-md:hidden")}>
            <CalendarHeart className="size-4" aria-hidden="true" />
            {labels.bookAppointment}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            className="grid size-11 place-items-center rounded-full border border-line text-charcoal transition-colors hover:bg-beige lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-ivory lg:hidden"
      >
        <nav aria-label={labels.mainNavigation} className="mx-auto flex max-w-7xl flex-col px-5 pb-10 pt-4 sm:px-8">
          <ul className="divide-y divide-line border-y border-line">
            {links.map((link, i) => (
              <li key={link.href} style={{ animationDelay: `${i * 50}ms` }} className="animate-fade-up">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between py-5 font-serif text-3xl",
                    isActive(link.href) ? "text-rose" : "text-charcoal",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <Link href={appointmentHref} className={buttonClasses("primary")}>
              <CalendarHeart className="size-4" aria-hidden="true" />
              {labels.bookAppointment}
            </Link>
            {telHref && (
              <a href={telHref} className={buttonClasses("secondary")}>
                <Phone className="size-4" aria-hidden="true" />
                {labels.call}
              </a>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
