import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarFilm } from '@/data/film';
import TombolFavorit from '@/components/TombolFavorit';
import Poster from '@/components/Poster';

export function generateStaticParams() {
  return daftarFilm.map((film) => ({ id: film.id }));
}

export default async function DetailFilmPage({ params }) {
  const { id } = await params;
  const film = daftarFilm.find((item) => item.id === id);

  if (!film) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/film"
        className="inline-block text-xs font-bold uppercase tracking-wider text-neutral-900 hover:text-red-600"
      >
        &larr; Kembali ke Jelajah Film
      </Link>

      <article className="grid gap-10 sm:grid-cols-[240px_1fr]">
        <div className="relative aspect-[2/3] w-full max-w-[240px] overflow-hidden rounded-sm shadow-xl">
          <Poster film={film} sizes="240px" priority ikonClass="text-8xl" />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
            {film.genre.join(' / ')}
          </p>
          <h1 className="font-display mt-2 text-4xl font-black leading-tight text-neutral-900 sm:text-5xl">
            {film.judul}
          </h1>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-neutral-300 py-4 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-xs uppercase tracking-wider text-neutral-500">Tahun</dt>
              <dd className="mt-1 font-semibold text-neutral-900">{film.tahun}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-neutral-500">Durasi</dt>
              <dd className="mt-1 font-semibold text-neutral-900">{film.durasi} menit</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-neutral-500">Rating</dt>
              <dd className="mt-1 font-semibold text-neutral-900">★ {film.rating}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-neutral-500">Sutradara</dt>
              <dd className="mt-1 font-semibold text-neutral-900">{film.sutradara}</dd>
            </div>
          </dl>

          <p className="mt-6 text-lg leading-relaxed text-neutral-700">
            {film.sinopsis}
          </p>

          <div className="mt-8">
            <TombolFavorit judulFilm={film.judul} />
          </div>
        </div>
      </article>
    </div>
  );
}