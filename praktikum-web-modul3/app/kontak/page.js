export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak</h1>
        <p className="mt-2 text-slate-600">
          Ada pertanyaan soal koleksi atau peminjaman? Hubungi pustakawan kami.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00 - 17.00 WIB</li>
            <li>Sabtu: 09.00 - 14.00 WIB</li>
            <li>Minggu &amp; Hari Libur: Tutup</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Kontak Pustakawan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Nama: Bu Rina (Pustakawan)</li>
            <li>Email: pustaka@bacakampus.example</li>
            <li>WhatsApp: 0812-0000-0000</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
