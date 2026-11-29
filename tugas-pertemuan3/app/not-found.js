import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="border-y-2 border-neutral-900 py-14 text-center">
      <p className="font-display text-8xl font-black text-red-600">404</p>
      <h1 className="font-display mt-3 text-2xl font-bold text-neutral-900">
        Halaman atau Film Tidak Ditemukan
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-neutral-600">
        Maaf, alamat yang kamu buka tidak tersedia atau film yang dicari tidak
        ada di katalog Marquee.
      </p>
      <Link
        href="/film"
        className="mt-6 inline-block bg-neutral-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-600"
      >
        Kembali ke Jelajah Film
      </Link>
    </div>
  );
}