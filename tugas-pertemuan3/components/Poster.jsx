import Image from 'next/image';

export default function Poster({ film, sizes, priority = false, ikonClass = 'text-6xl' }) {
  if (film.poster) {
    return (
      <Image
        src={film.poster}
        alt={`Poster ${film.judul}`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }

  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        background: `linear-gradient(160deg, ${film.warna[0]}, ${film.warna[1]})`,
      }}
    >
      <span className={ikonClass}>{film.ikon}</span>
    </div>
  );
}