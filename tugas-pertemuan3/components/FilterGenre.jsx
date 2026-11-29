'use client';

import { useState } from 'react';
import KartuFilm from '@/components/KartuFilm';

const daftarGenre = ['Semua', 'Drama', 'Komedi', 'Romantis', 'Thriller', 'Kriminal', 'Fiksi Ilmiah'];

export default function FilterGenre({ daftarFilm }) {
  const [genreAktif, setGenreAktif] = useState('Semua');

  const filmTampil =
    genreAktif === 'Semua'
      ? daftarFilm
      : daftarFilm.filter((film) => film.genre.includes(genreAktif));

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {daftarGenre.map((genre) => (
          <button
            key={genre}
            type="button"
            onClick={() => setGenreAktif(genre)}
            className={`cursor-pointer border-2 border-neutral-900 px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
              genreAktif === genre
                ? 'bg-neutral-900 text-white'
                : 'text-neutral-900 hover:bg-neutral-900/5'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-neutral-500">
        {filmTampil.length} film ditemukan
      </p>

      <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
        {filmTampil.map((film) => (
          <KartuFilm key={film.id} film={film} className="w-full" />
        ))}
      </div>
    </div>
  );
}