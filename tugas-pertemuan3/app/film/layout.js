export default function FilmLayout({ children }) {
  return (
    <section className="space-y-8">
      <div className="border-l-4 border-red-600 bg-white px-5 py-3">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-900">
          Koleksi Film Marquee
        </p>
        <p className="mt-1 text-xs text-neutral-500">
          Banner ini berasal dari Nested Layout (app/film/layout.js), sehingga
          muncul di halaman daftar film maupun halaman detail film.
        </p>
      </div>
      {children}
    </section>
  );
}