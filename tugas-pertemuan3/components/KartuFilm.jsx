import Link from 'next/link';
import Poster from '@/components/Poster';

export default function KartuFilm({ film, className = 'w-40 shrink-0 sm:w-44' }) {
  return (
    <Link href={`/film/${film.id}`} className={`group block ${className}`}>
      <div className="relative aspect-[2/3] overflow-hidden rounded-sm shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
        <Poster film={film} sizes="(max-width: 640px) 45vw, 200px" />
        <span className="absolute left-2 top-2 bg-white px-1.5 py-0.5 text-[11px] font-bold text-neutral-900">
          ★ {film.rating}
        </span>
      </div>
      <h3 className="font-display mt-2 text-base font-bold leading-tight text-neutral-900 transition group-hover:text-red-600">
        {film.judul}
      </h3>
      <p className="mt-0.5 text-xs text-neutral-500">
        {film.tahun} &middot; {film.genre[0]}
      </p>
    </Link>
  );
}