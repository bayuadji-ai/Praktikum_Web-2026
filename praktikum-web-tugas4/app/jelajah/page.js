import Link from "next/link";

export default async function HalamanJelajah() {
  const res = await fetch(
    "https://www.freetogame.com/api/games?platform=pc&sort-by=popularity",
    {
      cache: "no-store",
    },
  );

  if (!res.ok) {
    throw new Error("Gagal mengambil data dari API publik FreeToGame.");
  }

  const semuaGame = await res.json();
  const [unggulan, ...lainnya] = semuaGame.slice(0, 13); // 1 unggulan + 12 lainnya

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">
            Jelajah game gratis
          </h1>
          <p className="mt-2 text-sm text-muted">
            Data dari API publik{" "}
            <code className="rounded bg-panel px-1.5 py-0.5">
              freetogame.com
            </code>
            , diambil di Server Component.
          </p>
        </div>
        <Link
          href="/"
          className="text-sm font-semibold underline-offset-4 hover:underline"
        >
          Kembali ke koleksi
        </Link>
      </div>

      {/* Game unggulan */}
      <article className="grid overflow-hidden rounded-3xl border border-line bg-panel shadow-lg md:grid-cols-2">
        <img
          src={unggulan.thumbnail}
          alt={unggulan.title}
          className="h-64 w-full object-cover md:h-full"
        />
        <div className="flex flex-col justify-center gap-4 p-8">
          <span className="w-fit rounded-full bg-signal px-3 py-1 text-xs font-semibold text-ink">
            #1 Paling populer
          </span>
          <h2 className="font-display text-3xl font-bold">{unggulan.title}</h2>
          <p className="text-sm leading-relaxed text-muted">
            {unggulan.short_description}
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg bg-deck px-2.5 py-1 font-medium">
              {unggulan.genre}
            </span>
            <span className="rounded-lg bg-deck px-2.5 py-1 font-medium">
              {unggulan.publisher}
            </span>
            <span className="rounded-lg bg-deck px-2.5 py-1 font-medium">
              {unggulan.release_date}
            </span>
          </div>
          <a
            href={unggulan.game_url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-panel transition-colors hover:bg-signal hover:text-ink"
          >
            Mainkan gratis
          </a>
        </div>
      </article>

      {/* Etalase */}
      <div>
        <h2 className="mb-4 font-display text-lg font-bold">
          Game populer lainnya
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lainnya.map((game) => (
            <article
              key={game.id}
              className="group overflow-hidden rounded-2xl border border-line bg-panel shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <img
                  src={game.thumbnail}
                  alt={game.title}
                  className="h-36 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2 p-4">
                <span className="rounded-md bg-deck px-2 py-0.5 text-[11px] font-semibold">
                  {game.genre}
                </span>
                <h3 className="truncate font-display font-bold">
                  {game.title}
                </h3>
                <p className="line-clamp-2 text-xs text-muted">
                  {game.short_description}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="truncate text-[11px] text-muted">
                    {game.publisher}
                  </span>
                  <a
                    href={game.game_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-xs font-semibold underline-offset-4 hover:underline"
                  >
                    Lihat
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
