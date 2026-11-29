import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-8">
      <div className="border-b border-neutral-300 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
          Tentang
        </p>
        <h1 className="font-display mt-2 text-4xl font-black text-neutral-900">
          Tentang Marquee
        </h1>
        <p className="mt-3 max-w-2xl text-neutral-600">
          Marquee adalah katalog film bergaya majalah yang dibuat sebagai tugas
          praktikum Next.js. Semua data film disimpan di file lokal tanpa
          database, dan setiap film punya halaman detailnya sendiri.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-neutral-300 bg-white p-5">
          <h2 className="font-display text-lg font-bold text-neutral-900">
            Teknologi
          </h2>
          <ul className="mt-2 space-y-1 text-sm text-neutral-600">
            <li>Next.js (App Router)</li>
            <li>React dan Tailwind CSS</li>
            <li>Data statis di data/film.js</li>
          </ul>
        </div>
        <div className="border border-neutral-300 bg-white p-5">
          <h2 className="font-display text-lg font-bold text-neutral-900">
            Fitur
          </h2>
          <ul className="mt-2 space-y-1 text-sm text-neutral-600">
            <li>Filter film berdasarkan genre</li>
            <li>Halaman detail dengan Dynamic Route</li>
            <li>Halaman 404 khusus</li>
          </ul>
        </div>
      </div>

      <Link
        href="/film"
        className="inline-block bg-neutral-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-600"
      >
        Mulai Jelajah Film
      </Link>
    </div>
  );
}