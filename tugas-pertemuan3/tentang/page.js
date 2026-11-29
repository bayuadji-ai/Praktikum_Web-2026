import Link from "next/link";

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Tentang LayarKita</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          LayarKita adalah katalog film dan anime bergaya streaming yang dibuat
          sebagai tugas praktikum Next.js. Semua data film disimpan di file
          lokal tanpa database, dan setiap film punya halaman detail sendiri.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-slate-900/60 p-5">
          <h2 className="font-semibold text-white">Teknologi</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-400">
            <li>Next.js (App Router)</li>
            <li>React dan Tailwind CSS</li>
            <li>Data statis di data/film.js</li>
          </ul>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-900/60 p-5">
          <h2 className="font-semibold text-white">Fitur</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-400">
            <li>Filter film berdasarkan genre</li>
            <li>Halaman detail dengan Dynamic Route</li>
            <li>Halaman 404 khusus</li>
          </ul>
        </div>
      </div>

      <Link
        href="/film"
        className="inline-block rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-amber-300"
      >
        Mulai Jelajah Film
      </Link>
    </div>
  );
}
