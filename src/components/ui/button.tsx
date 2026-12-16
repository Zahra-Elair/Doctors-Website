import Link from "next/link";
import { cn } from "@/lib/utils";

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 py-3.5 text-[0.95rem] font-medium transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-60 min-h-12";

const variants = {
  primary: "bg-charcoal text-ivory hover:bg-sage-deep shadow-soft hover:shadow-lift hover:-translate-y-0.5",
  secondary: "border border-charcoal/20 text-charcoal hover:border-charcoal/60 hover:bg-white/60",
  light: "bg-ivory text-charcoal hover:bg-white shadow-soft hover:-translate-y-0.5",
  outlineLight: "border border-ivory/30 text-ivory hover:bg-ivory/10 hover:border-ivory/60",
  whatsapp: "bg-[#1f7a4d] text-white hover:bg-[#186640] shadow-soft hover:-translate-y-0.5",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClasses(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

type LinkButtonProps = {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function ButtonLink({ href, variant = "primary", className, children, external, ...rest }: LinkButtonProps) {
  const cls = buttonClasses(variant, className);
  const isExternal = external || /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
