export default function ProductCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex h-full animate-pulse flex-col overflow-hidden rounded-2xl border border-rose-200/60 bg-rose-50"
    >
      <div className="aspect-[4/3] w-full bg-rose-100" />

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <div className="h-5 w-3/4 rounded-full bg-rose-100" />
        <div className="mt-2.5 h-3.5 w-full rounded-full bg-rose-100/80" />

        <div className="mt-4 flex items-center gap-3">
          <div className="h-6 w-20 rounded-full bg-rose-100" />
          <div className="h-4 w-14 rounded-full bg-rose-100/80" />
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-rose-200 pt-4">
          <div className="space-y-1.5">
            <div className="h-3 w-20 rounded-full bg-rose-100/80" />
            <div className="h-4 w-14 rounded-full bg-rose-100" />
          </div>
          <div className="h-9 w-28 rounded-full bg-rose-100" />
        </div>
      </div>
    </div>
  );
}