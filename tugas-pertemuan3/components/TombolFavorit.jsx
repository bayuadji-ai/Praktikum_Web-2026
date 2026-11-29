'use client';

import { useState } from 'react';

export default function TombolFavorit({ judulFilm }) {
  const [tersimpan, setTersimpan] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={() => setTersimpan(!tersimpan)}
        className={`cursor-pointer px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition ${
          tersimpan
            ? 'bg-red-600 hover:bg-red-700'
            : 'bg-neutral-900 hover:bg-red-600'
        }`}
      >
        {tersimpan ? '✓ Ada di Daftar Saya' : '+ Tambah ke Daftar Saya'}
      </button>
      <span className="text-sm text-neutral-500">
        {tersimpan
          ? `${judulFilm} sudah masuk daftar tontonanmu.`
          : `Simpan ${judulFilm} untuk ditonton nanti.`}
      </span>
    </div>
  );
}