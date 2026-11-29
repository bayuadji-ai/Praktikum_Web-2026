import { daftarFilm } from '@/data/film';
import FilterGenre from '@/components/FilterGenre';

export default function JelajahFilmPage() {
  return (
    <div>
      <h1 className="font-display text-4xl font-black text-neutral-900">
        Jelajah Film
      </h1>
      <p className="mt-2 mb-6 text-sm text-neutral-600">
        Pilih genre untuk menyaring film, lalu klik poster untuk melihat detailnya.
      </p>

      <FilterGenre daftarFilm={daftarFilm} />
    </div>
  );
}