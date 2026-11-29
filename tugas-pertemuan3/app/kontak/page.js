export default function KontakPage() {
  return (
    <div className="space-y-8">
      <div className="border-b border-neutral-300 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
          Kontak
        </p>
        <h1 className="font-display mt-2 text-4xl font-black text-neutral-900">
          Hubungi Kami
        </h1>
        <p className="mt-3 text-neutral-600">
          Punya saran film atau menemukan data yang keliru? Hubungi pengelola.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-neutral-300 bg-white p-5">
          <h2 className="font-display text-lg font-bold text-neutral-900">
            Pengelola
          </h2>
          <ul className="mt-2 space-y-1 text-sm text-neutral-600">
            <li>Nama: Ethan Mahendra</li>
            <li>Email: ethan.junior@gmail.com</li>
          </ul>
        </div>
        <div className="border border-neutral-300 bg-white p-5">
          <h2 className="font-display text-lg font-bold text-neutral-900">
            Jam Respon
          </h2>
          <ul className="mt-2 space-y-1 text-sm text-neutral-600">
            <li>Senin - Jumat: 09.00 - 17.00 WIB</li>
            <li>Akhir pekan: balasan menyusul</li>
          </ul>
        </div>
      </div>
    </div>
  );
}