import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatAddress, mailHref, telHref, whatsappHref } from "@/lib/contact";
import { localePath, routes } from "@/lib/i18n-helpers";
import { Container } from "@/components/ui/container";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { OpeningHoursList } from "@/components/sections/contact-details";
import { Logo } from "./logo";
import { FooterYear } from "./footer-year";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { footer, nav, common } = dict;
  const address = formatAddress();
  const wa = whatsappHref(dict.appointment.whatsappMessage);
  const socials = [
    { href: siteConfig.social.instagram, label: "Instagram", icon: InstagramIcon },
    { href: siteConfig.social.facebook, label: "Facebook", icon: FacebookIcon },
    { href: siteConfig.social.linkedin, label: "LinkedIn", icon: LinkedInIcon },
  ].filter((s): s is typeof s & { href: string } => Boolean(s.href));

  const navLinks = [
    { href: localePath(locale, routes.home), label: nav.home },
    { href: localePath(locale, routes.about), label: nav.about },
    { href: localePath(locale, routes.services), label: nav.services },
    { href: localePath(locale, routes.appointment), label: nav.appointment },
    { href: localePath(locale, routes.contact), label: nav.contact },
  ];

  const linkCls = "text-ivory/70 transition-colors hover:text-ivory";

  return (
    <footer className="bg-charcoal text-ivory">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo locale={locale} light />
            <p className="mt-6 max-w-sm text-ivory/70">{footer.tagline}</p>
            {socials.length > 0 && (
              <div className="mt-6">
                <p className="sr-only">{footer.followUs}</p>
                <ul className="flex gap-2">
                  {socials.map(({ href, label, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="grid size-10 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:bg-ivory/10"
                      >
                        <Icon className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <nav aria-label={footer.navigation} className="lg:col-span-2">
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory/50 rtl:tracking-normal">
              {footer.navigation}
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory/50 rtl:tracking-normal">
              {footer.contact}
            </h2>
            <ul className="mt-5 space-y-3 text-ivory/70">
              <li className="flex items-start gap-3">
                <Phone className="mt-1 size-4 shrink-0" aria-hidden="true" />
                {telHref ? (
                  <a href={telHref} className={linkCls} dir="ltr">
                    {siteConfig.contact.phoneDisplay ?? siteConfig.contact.phone}
                  </a>
                ) : (
                  <span className="italic">{common.phone} — {common.toConfirm}</span>
                )}
              </li>
              {wa && (
                <li className="flex items-start gap-3">
                  <WhatsAppIcon className="mt-1 size-4 shrink-0" />
                  <a href={wa} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    {common.writeWhatsapp}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <Mail className="mt-1 size-4 shrink-0" aria-hidden="true" />
                {mailHref ? (
                  <a href={mailHref} className={`${linkCls} break-all`}>
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span className="italic">{common.email} — {common.toConfirm}</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
                {address ? <address className="not-italic">{address}</address> : <span className="italic">{common.address} — {common.toConfirm}</span>}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <OpeningHoursList t={common} light />
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-ivory/15 p-5 text-sm text-ivory/70">
          <strong className="font-medium text-ivory">{common.emergency.title}</strong> {common.emergency.text}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-sm text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>
            © <FooterYear /> {siteConfig.doctor.name[locale]}. {footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href={localePath(locale, routes.legal)} className={linkCls}>
                {footer.legalNotice}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, routes.privacy)} className={linkCls}>
                {footer.privacy}
              </Link>
            </li>
          </ul>
        </div>
        <p className="mt-4 text-xs text-ivory/40">{footer.medicalNotice}</p>
      </Container>
    </footer>
  );
}
