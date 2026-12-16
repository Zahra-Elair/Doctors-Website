import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, DM_Sans, IBM_Plex_Sans_Arabic, Noto_Naskh_Arabic } from "next/font/google";
import { isLocale, localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/contact";
import { localePath, routes } from "@/lib/i18n-helpers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Logo } from "@/components/layout/logo";
import { RevealObserver } from "@/components/ui/reveal-observer";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-naskh",
  display: "swap",
  preload: false,
});
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#faf7f2",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const doctor = siteConfig.doctor.name[lang];
  return {
    metadataBase: new URL(siteConfig.url),
    title: { template: `%s | ${doctor}`, default: doctor },
    applicationName: doctor,
    authors: [{ name: doctor }],
    formatDetection: { telephone: true, email: true, address: true },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const { nav, common } = dict;

  const links = [
    { href: localePath(lang, routes.home), label: nav.home },
    { href: localePath(lang, routes.about), label: nav.about },
    { href: localePath(lang, routes.services), label: nav.services },
    { href: localePath(lang, routes.contact), label: nav.contact },
  ];

  return (
    <html
      lang={lang}
      dir={localeMeta[lang].dir}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${cormorant.variable} ${dmSans.variable} ${naskh.variable} ${plexArabic.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-charcoal px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {nav.skipToContent}
        </a>
        <Header
          locale={lang}
          logo={<Logo locale={lang} />}
          links={links}
          appointmentHref={localePath(lang, routes.appointment)}
          telHref={telHref}
          labels={{
            bookAppointment: common.bookAppointment,
            openMenu: nav.openMenu,
            closeMenu: nav.closeMenu,
            mainNavigation: nav.mainNavigation,
            call: common.callUs,
            switchLanguage: common.switchTo,
          }}
        />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer locale={lang} dict={dict} />
        <RevealObserver />
      </body>
    </html>
  );
}
