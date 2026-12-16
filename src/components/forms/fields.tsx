"use client";

import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export const inputCls =
  "block w-full rounded-xl border bg-white/80 px-4 py-3.5 text-[1rem] text-charcoal placeholder:text-muted/60 transition-colors duration-200 hover:border-charcoal/30 focus:border-sage-deep focus:bg-white focus:outline-none focus:ring-4 focus:ring-sage-soft aria-[invalid=true]:border-rose aria-[invalid=true]:ring-blush-soft";

export function Field({
  id,
  label,
  required,
  optionalLabel,
  hint,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean;
  optionalLabel?: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={id} className="mb-2 text-sm font-medium text-charcoal">
        {label}
        {required ? (
          <span className="ms-1 text-rose" aria-hidden="true">
            *
          </span>
        ) : (
          optionalLabel && <span className="ms-1.5 font-normal text-muted">({optionalLabel})</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-rose" role="alert">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function describedBy(id: string, error?: string, hint?: string) {
  const ids = [error ? `${id}-error` : null, !error && hint ? `${id}-hint` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

/** Hidden honeypot field to filter basic spam bots. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
