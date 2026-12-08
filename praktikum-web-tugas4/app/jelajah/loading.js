export default function LoadingJelajah() {
  return (
    <div className="space-y-10" aria-busy="true">
      <p className="text-sm text-muted">
        Mengambil daftar game dari FreeToGame…
      </p>
      <div className="grid gap-6 rounded-md border border-line bg-panel p-5 md:grid-cols-[3fr_2fr]">
        <div className="aspect-video rounded bg-line motion-safe:animate-pulse" />
        <div className="space-y-3 self-center">
          <div className="h-8 w-2/3 rounded bg-line motion-safe:animate-pulse" />
          <div className="h-4 w-full rounded bg-line motion-safe:animate-pulse" />
          <div className="h-4 w-4/5 rounded bg-line motion-safe:animate-pulse" />
        </div>
      </div>
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div key={n}>
            <div className="aspect-video rounded bg-line motion-safe:animate-pulse" />
            <div className="mt-3 h-4 w-2/3 rounded bg-line motion-safe:animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
