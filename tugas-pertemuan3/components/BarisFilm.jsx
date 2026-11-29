import KartuFilm from '@/components/KartuFilm';

export default function BarisFilm({ judul, daftar }) {
  return (
    <section>
      <div className="mb-4 border-t-2 border-neutral-900 pt-3">
        <h2 className="font-display text-2xl font-bold text-neutral-900">
          {judul}
        </h2>
      </div>
      <div className="sembunyi-scrollbar -mx-6 flex gap-5 overflow-x-auto px-6 pb-2">
        {daftar.map((film) => (
          <KartuFilm key={film.id} film={film} />
        ))}
      </div>
    </section>
  );
}