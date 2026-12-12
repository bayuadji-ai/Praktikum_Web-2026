import { createBarang, getBarang } from "./actions";
import { AksiBarang } from "./aksi-barang";

const input =
  "w-full rounded-sm border border-line bg-white px-3 py-2 text-sm placeholder:text-muted/70";
const label = "mb-1 block text-sm font-medium";
const btnPrimary =
  "rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-white hover:brightness-110";

const tanggal = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function levelStok(jumlah: number) {
  if (jumlah === 0) return { teks: "Habis", kelas: "bg-danger/10 text-danger" };
  if (jumlah <= 3)
    return { teks: "Menipis", kelas: "bg-amber-100 text-amber-800" };
  return { teks: "Cukup", kelas: "bg-ok/10 text-ok" };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const daftar = await getBarang(q);
  const tidakTersedia = daftar.filter((b) => !b.tersedia).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Inventaris Barang Lab
        </h1>
        <p className="mt-3 text-muted">
          {daftar.length} barang
          {tidakTersedia > 0 ? `, ${tidakTersedia} tidak tersedia` : ""}
          {q ? `, hasil pencarian “${q}”` : ""}
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[20rem_1fr] lg:items-start">
        {/* PANEL KIRI: CARI + TAMBAH */}
        <aside className="space-y-6 lg:sticky lg:top-6">
          <form method="GET" role="search">
            <label htmlFor="q" className={label}>
              Cari barang
            </label>
            <div className="flex gap-2">
              <input
                id="q"
                name="q"
                defaultValue={q ?? ""}
                placeholder="Nama atau lokasi"
                className={input}
              />
              <button type="submit" className={btnPrimary}>
                Cari
              </button>
            </div>
            {q && (
              <a href="/" className="mt-2 inline-block text-sm underline">
                Tampilkan semua barang
              </a>
            )}
          </form>

          <form
            action={createBarang}
            className="space-y-4 border border-line bg-sheet p-4"
          >
            <h2 className="text-lg font-bold">Tambah barang</h2>
            <div>
              <label htmlFor="namaBarang" className={label}>
                Nama barang
              </label>
              <input
                id="namaBarang"
                name="namaBarang"
                required
                placeholder="Contoh: Multimeter digital"
                className={input}
              />
            </div>
            <div>
              <label htmlFor="lokasi" className={label}>
                Lokasi
              </label>
              <input
                id="lokasi"
                name="lokasi"
                required
                placeholder="Contoh: Lab 2, Rak A"
                className={input}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="jumlah" className={label}>
                  Jumlah
                </label>
                <input
                  id="jumlah"
                  type="number"
                  name="jumlah"
                  min={0}
                  defaultValue={1}
                  required
                  className={input}
                />
              </div>
              <div>
                <label htmlFor="tanggalMasuk" className={label}>
                  Tanggal masuk
                </label>
                <input
                  id="tanggalMasuk"
                  type="date"
                  name="tanggalMasuk"
                  required
                  className={input}
                />
              </div>
            </div>
            <button type="submit" className={`${btnPrimary} w-full`}>
              Simpan barang
            </button>
          </form>
        </aside>

        {/* DAFTAR */}
        <section aria-label="Daftar barang">
          {daftar.length === 0 ? (
            <div className="border border-dashed border-line bg-sheet p-8">
              <p className="font-semibold">
                {q
                  ? `Tidak ada barang yang cocok dengan “${q}”.`
                  : "Belum ada barang."}
              </p>
              <p className="mt-1 text-sm text-muted">
                {q
                  ? "Coba kata kunci lain, atau tampilkan semua barang."
                  : "Tambahkan barang pertama lewat formulir di samping."}
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {daftar.map((b) => {
                const level = levelStok(b.jumlah);
                return (
                  <li
                    key={b.id}
                    className={`overflow-hidden rounded-md border border-l-4 border-line bg-sheet ${
                      b.tersedia ? "border-l-ok" : "border-l-danger"
                    }`}
                  >
                    <div className="grid md:grid-cols-[1fr_9.5rem]">
                      {/* INFO */}
                      <div className="space-y-4 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-sm font-bold tabular-nums text-muted">
                            BRG-{String(b.id).padStart(3, "0")}
                          </span>

                          <span className="inline-flex items-center gap-2 text-sm font-semibold">
                            <span
                              className={`size-2.5 rounded-full ${
                                b.tersedia ? "bg-ok" : "bg-danger"
                              }`}
                            />
                            {b.tersedia ? "Tersedia" : "Tidak tersedia"}
                          </span>
                        </div>

                        <div>
                          <p className="text-xl font-bold leading-tight">
                            {b.namaBarang}
                          </p>
                          <p className="mt-1 text-sm text-muted">
                            {b.lokasi}, masuk {tanggal.format(b.tanggalMasuk)}
                          </p>
                        </div>

                        <AksiBarang
                          barang={{
                            id: b.id,
                            namaBarang: b.namaBarang,
                            lokasi: b.lokasi,
                            jumlah: b.jumlah,
                            tersedia: b.tersedia,
                            tanggalMasuk: b.tanggalMasuk
                              .toISOString()
                              .slice(0, 10),
                          }}
                        />
                      </div>

                      {/* STOK */}
                      <div className="flex items-center justify-between gap-3 border-t border-line bg-bench/60 px-4 py-3 md:flex-col md:justify-center md:border-l md:border-t-0 md:text-center">
                        <div>
                          <p className="text-4xl font-extrabold leading-none tabular-nums">
                            {b.jumlah}
                          </p>
                          <p className="mt-1 text-xs text-muted">stok</p>
                        </div>
                        <span
                          className={`rounded-sm px-2.5 py-1 text-xs font-semibold ${level.kelas}`}
                        >
                          {level.teks}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
