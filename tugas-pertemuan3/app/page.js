import Link from 'next/link';
import { daftarFilm } from '@/data/film';
import BarisFilm from '@/components/BarisFilm';
import Poster from '@/components/Poster';

export default function BerandaPage() {
  const urutRating = [...daftarFilm].sort((a, b) => b.rating - a.rating);
  const unggulan = urutRating[0];
  const santai = daftarFilm.filter(
    (f) => f.genre.includes('Komedi') || f.genre.includes('Romantis')
  );
  const tegang = daftarFilm.filter(
    (f) => f.genre.includes('Thriller') || f.genre.includes('Kriminal')
  );

  return (
    <div className="space-y-12">
      <section className="grid items-center gap-8 border-b border-neutral-300 pb-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
            Film Pilihan Hari Ini
          </p>
          <h1 className="font-display mt-3 text-5xl font-black leading-[1.05] text-neutral-900 sm:text-6xl">
            {unggulan.judul}
          </h1>
          <p className="mt-3 text-sm text-neutral-500">
            {unggulan.tahun} &middot; {unggulan.genre.join(' / ')} &middot;{' '}
            {unggulan.durasi} menit
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-neutral-700">
            {unggulan.sinopsis}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/film/${unggulan.id}`}
              className="bg-neutral-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-600"
            >
              Lihat Detail
            </Link>
            <Link
              href="/film"
              className="border-2 border-neutral-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
            >
              Jelajah Semua Film
            </Link>
          </div>
        </div>

        <Link
          href={`/film/${unggulan.id}`}
          className="mx-auto block w-full max-w-xs"
        >
          <div className="relative aspect-[2/3] rotate-2 overflow-hidden rounded-sm shadow-2xl transition duration-300 hover:rotate-0">
            <Poster film={unggulan} sizes="320px" priority ikonClass="text-9xl" />
            <span className="absolute left-3 top-3 bg-white px-2 py-1 text-xs font-bold text-neutral-900">
              ★ {unggulan.rating}
            </span>
          </div>
        </Link>
      </section>

      <BarisFilm judul="Sedang Populer" daftar={urutRating} />
      <BarisFilm judul="Komedi & Romantis" daftar={santai} />
      <BarisFilm judul="Tegang & Kriminal" daftar={tegang} />
    </div>
  );
}