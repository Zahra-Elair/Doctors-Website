"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { Botanical } from "@/components/ui/botanical";

const copy = {
  fr: { title: "Page introuvable", text: "La page que vous recherchez n'existe pas ou a été déplacée.", cta: "Retour à l'accueil" },
  ar: { title: "الصفحة غير موجودة", text: "الصفحة التي تبحثين عنها غير موجودة أو تم نقلها.", cta: "العودة إلى الرئيسية" },
};

export default function NotFound() {
  const pathname = usePathname() ?? "/fr";
  const locale = pathname.startsWith("/ar") ? "ar" : "fr";
  const t = copy[locale];
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden py-24">
      <Botanical className="absolute -end-6 top-0 h-[28rem] text-sage/40" />
      <div className="mx-auto max-w-xl px-6 text-center">
        <p className="font-serif text-8xl italic text-rose/60">404</p>
        <h1 className="mt-4 text-4xl">{t.title}</h1>
        <p className="mt-4 text-muted">{t.text}</p>
        <Link href={`/${locale}`} className={buttonClasses("primary", "mt-10")}>
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
          {t.cta}
        </Link>
      </div>
    </section>
  );
}
