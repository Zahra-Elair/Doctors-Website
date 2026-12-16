export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <span className="size-10 animate-spin rounded-full border-2 border-blush border-t-rose" />
      <span className="sr-only">Chargement… / جارٍ التحميل…</span>
    </div>
  );
}
