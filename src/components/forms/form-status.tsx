"use client";

import { forwardRef } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";

export const SuccessPanel = forwardRef<HTMLDivElement, { title: string; text: string; actionLabel: string; onReset: () => void }>(
  function SuccessPanel({ title, text, actionLabel, onReset }, ref) {
    return (
      <div
        ref={ref}
        tabIndex={-1}
        role="status"
        className="animate-fade-up flex flex-col items-center rounded-3xl border border-sage/40 bg-sage-soft px-6 py-14 text-center outline-none sm:px-12"
      >
        <span className="grid size-16 place-items-center rounded-full bg-ivory text-sage-deep shadow-soft">
          <CircleCheck className="size-8" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-3xl">{title}</h2>
        <p className="mt-3 max-w-md text-muted">{text}</p>
        <button
          type="button"
          onClick={onReset}
          className="mt-8 text-sm font-medium text-charcoal underline decoration-sage-deep/40 underline-offset-[6px] hover:decoration-sage-deep"
        >
          {actionLabel}
        </button>
      </div>
    );
  },
);

export function ErrorBanner({ title, text }: { title: string; text?: string }) {
  return (
    <div role="alert" className="flex gap-3 rounded-2xl border border-rose/30 bg-blush-soft p-4 text-sm">
      <CircleAlert className="mt-0.5 size-5 shrink-0 text-rose" aria-hidden="true" />
      <div>
        <p className="font-semibold text-charcoal">{title}</p>
        {text && <p className="mt-1 text-muted">{text}</p>}
      </div>
    </div>
  );
}
