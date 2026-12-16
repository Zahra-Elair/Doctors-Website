import { cn } from "@/lib/utils";

/** Delicate hand-drawn style branch used as a decorative accent. */
export function Botanical({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 320"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      <path d="M100 318C98 250 96 180 104 110 110 62 120 30 132 4" />
      <path d="M101 262c-22-8-44-28-52-56 26 2 46 22 52 56Z" />
      <path d="M102 222c20-10 40-32 44-60-24 6-42 28-44 60Z" />
      <path d="M101 178c-20-6-40-24-48-50 24 2 42 20 48 50Z" />
      <path d="M104 140c18-10 34-30 36-54-22 6-36 26-36 54Z" />
      <path d="M106 100c-16-6-30-20-36-42 20 2 32 18 36 42Z" />
      <path d="M112 66c14-8 26-24 28-44-18 6-28 22-28 44Z" />
      <circle cx="132" cy="6" r="3.2" />
    </svg>
  );
}

/** Soft organic blob for backgrounds. */
export function Blob({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" aria-hidden="true" className={cn("pointer-events-none", className)}>
      <path
        fill="currentColor"
        d="M421 95c56 41 103 104 104 170 2 66-43 135-99 186-57 51-125 84-196 74-71-9-144-61-172-130-27-68-9-153 37-212 46-60 121-94 190-102 69-8 80-27 136 14Z"
      />
    </svg>
  );
}
