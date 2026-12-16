import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["italic", "normal"], variable: "--font-cormorant" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

export const metadata: Metadata = {
  title: "Page introuvable — الصفحة غير موجودة",
  robots: { index: false },
};

/** Bilingual 404 for URLs that match no route. */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${cormorant.variable} ${dmSans.variable} antialiased`}>
      <body className="flex min-h-dvh items-center justify-center bg-ivory px-6">
        <main className="max-w-xl py-24 text-center">
          <p className="font-serif text-8xl italic text-rose/60">404</p>
          <h1 className="mt-4 text-4xl">Page introuvable</h1>
          <p className="mt-3 text-muted">La page que vous recherchez n&apos;existe pas ou a été déplacée.</p>
          <div lang="ar" dir="rtl" className="mt-8 border-t border-line pt-8">
            <h2 className="text-3xl">الصفحة غير موجودة</h2>
            <p className="mt-3 text-muted">الصفحة التي تبحثين عنها غير موجودة أو تم نقلها.</p>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/fr" className="inline-flex min-h-12 items-center rounded-full bg-charcoal px-6 text-ivory hover:bg-sage-deep">
              Retour à l&apos;accueil
            </Link>
            <Link href="/ar" lang="ar" className="inline-flex min-h-12 items-center rounded-full border border-charcoal/20 px-6 text-charcoal hover:bg-white/60">
              العودة إلى الرئيسية
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
