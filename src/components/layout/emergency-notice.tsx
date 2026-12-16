import { Siren } from "lucide-react";
import { cn } from "@/lib/utils";

export function EmergencyNotice({ title, text, className }: { title: string; text: string; className?: string }) {
  return (
    <aside
      role="note"
      className={cn("flex gap-4 rounded-2xl border border-rose/20 bg-blush-soft p-5 text-sm text-ink", className)}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ivory text-rose">
        <Siren className="size-5" aria-hidden="true" />
      </span>
      <div>
        <p className="font-semibold text-charcoal">{title}</p>
        <p className="mt-1 text-muted">{text}</p>
      </div>
    </aside>
  );
}
