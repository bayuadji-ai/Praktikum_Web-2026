"use client";

import { useEffect, useState } from "react";

const STATUS_LIST = ["Semua", "Wishlist", "Dimainkan", "Tamat"];
const STATUS = ["Wishlist", "Dimainkan", "Tamat"];
const WARNA_SAMPUL = [
  "bg-ink text-panel",
  "bg-deck text-ink",
  "bg-signal text-ink",
];
const FORM_KOSONG = {
  judul: "",
  genre: "",
  platform: "PC",
  status: "Wishlist",
  rating: "",
  gambar: "",
};

// Warna kotak skor ala situs review game
function warnaSkor(rating) {
  if (!rating) return "bg-panel text-muted";
  if (rating >= 8) return "bg-done text-white";
  if (rating >= 5) return "bg-signal text-ink";
  return "bg-ink text-panel ring-1 ring-panel/40";
}

function inisial(judul) {
  return judul
    .split(" ")
    .map((kata) => kata[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function KoleksiGameClient() {
  const [daftarGame, setDaftarGame] = useState([]); // hasil cari/filter
  const [semuaGame, setSemuaGame] = useState([]); // untuk statistik
  const [cari, setCari] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [form, setForm] = useState(FORM_KOSONG);
  const [loading, setLoading] = useState(true);
  const [pesan, setPesan] = useState({ tipe: "", teks: "" });

  async function ambilData(kata, stat) {
    const params = new URLSearchParams();
    if (kata.trim()) params.set("cari", kata.trim());
    if (stat !== "Semua") params.set("status", stat);

    // Parallel fetching: daftar terfilter + seluruh data untuk statistik
    const [resFilter, resSemua] = await Promise.all([
      fetch(`/api/koleksi?${params.toString()}`),
      fetch("/api/koleksi"),
    ]);
    if (!resFilter.ok || !resSemua.ok)
      throw new Error("Gagal memuat koleksi game.");
    const [jsonFilter, jsonSemua] = await Promise.all([
      resFilter.json(),
      resSemua.json(),
    ]);
    return { filter: jsonFilter.data, semua: jsonSemua.data };
  }

  async function muatGame(kata = cari, stat = filterStatus) {
    setLoading(true);
    try {
      const hasil = await ambilData(kata, stat);
      setDaftarGame(hasil.filter);
      setSemuaGame(hasil.semua);
    } catch (err) {
      setPesan({ tipe: "error", teks: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const hasil = await ambilData("", "Semua");
        setDaftarGame(hasil.filter);
        setSemuaGame(hasil.semua);
      } catch (err) {
        setPesan({ tipe: "error", teks: err.message });
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  // Kirim request, tampilkan pesan dari server, lalu muat ulang
  async function kirim(url, options) {
    setPesan({ tipe: "", teks: "" });
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    const json = await res.json();
    if (!res.ok) {
      setPesan({
        tipe: "error",
        teks: json.errors ? json.errors.join(", ") : json.pesan,
      });
      return false;
    }
    setPesan({ tipe: "sukses", teks: json.pesan });
    await muatGame();
    return true;
  }

  async function handleTambah(e) {
    e.preventDefault();
    const berhasil = await kirim("/api/koleksi", {
      method: "POST",
      body: JSON.stringify({
        ...form,
        rating: form.rating === "" ? null : Number(form.rating),
        gambar: form.gambar.trim() || null,
      }),
    });
    if (berhasil) setForm(FORM_KOSONG);
  }

  function ubahStatus(game, status) {
    kirim(`/api/koleksi/${game.id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  }

  function ubahRating(game, rating) {
    kirim(`/api/koleksi/${game.id}`, {
      method: "PATCH",
      body: JSON.stringify({ rating }),
    });
  }

  function handleHapus(game) {
    if (!confirm(`Hapus "${game.judul}" dari koleksi?`)) return;
    kirim(`/api/koleksi/${game.id}`, { method: "DELETE" });
  }

  function pilihFilter(stat) {
    setFilterStatus(stat);
    muatGame(cari, stat);
  }

  const hitung = (status) =>
    status === "Semua"
      ? semuaGame.length
      : semuaGame.filter((g) => g.status === status).length;

  const WARNA_ANGKA = {
    Semua: "text-panel",
    Wishlist: "text-panel",
    Dimainkan: "text-signal",
    Tamat: "text-done",
  };

  const inputClass =
    "w-full rounded-xl border border-line bg-deck/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted outline-none transition focus:border-ink focus:bg-panel focus:ring-4 focus:ring-signal/20";
  const labelClass = "mb-1.5 block text-xs font-semibold text-muted";
  const kartuClass = "rounded-2xl border border-line bg-panel p-5 shadow-sm";

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-ink p-8 text-panel shadow-xl">
        <div
          className="absolute right-0 top-0 h-full w-2 bg-signal"
          aria-hidden="true"
        />
        <h1 className="font-display text-4xl font-bold tracking-tight">
          Koleksi Game Saya
        </h1>
        <p className="mt-2 max-w-xl text-sm text-panel/70">
          Kelola wishlist, game yang sedang dimainkan, dan yang sudah tamat
          melalui Route Handler{" "}
          <code className="rounded bg-panel/10 px-1.5 py-0.5">
            /api/koleksi
          </code>
          .
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STATUS_LIST.map((stat) => (
            <div
              key={stat}
              className="rounded-2xl bg-panel/5 p-4 ring-1 ring-panel/15"
            >
              <div
                className={`font-display text-3xl font-bold ${WARNA_ANGKA[stat]}`}
              >
                {hitung(stat)}
              </div>
              <div className="mt-0.5 text-sm text-panel/60">
                {stat === "Semua" ? "Total game" : stat}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <div className={kartuClass}>
            <h2 className="mb-3 font-display text-base font-bold">
              Filter status
            </h2>
            <div className="space-y-1">
              {STATUS_LIST.map((stat) => (
                <button
                  key={stat}
                  onClick={() => pilihFilter(stat)}
                  aria-pressed={filterStatus === stat}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    filterStatus === stat
                      ? "bg-ink text-panel"
                      : "text-muted hover:bg-deck hover:text-ink"
                  }`}
                >
                  <span>{stat}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs tabular-nums ${
                      filterStatus === stat
                        ? "bg-signal text-ink"
                        : "bg-deck text-muted"
                    }`}
                  >
                    {hitung(stat)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleTambah} className={kartuClass}>
            <h2 className="mb-4 font-display text-base font-bold">
              Tambah game
            </h2>
            <div className="space-y-3">
              <div>
                <label htmlFor="judul" className={labelClass}>
                  Judul
                </label>
                <input
                  id="judul"
                  type="text"
                  placeholder="Warframe"
                  value={form.judul}
                  onChange={(e) => setForm({ ...form, judul: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="genre" className={labelClass}>
                  Genre
                </label>
                <input
                  id="genre"
                  type="text"
                  placeholder="Shooter"
                  value={form.genre}
                  onChange={(e) => setForm({ ...form, genre: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="gambar" className={labelClass}>
                  URL gambar, boleh dikosongkan
                </label>
                <input
                  id="gambar"
                  type="url"
                  placeholder="https://..."
                  value={form.gambar}
                  onChange={(e) => setForm({ ...form, gambar: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="platform" className={labelClass}>
                    Platform
                  </label>
                  <select
                    id="platform"
                    value={form.platform}
                    onChange={(e) =>
                      setForm({ ...form, platform: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="PC">PC</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Konsol">Konsol</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="status" className={labelClass}>
                    Status
                  </label>
                  <select
                    id="status"
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="Wishlist">Wishlist</option>
                    <option value="Dimainkan">Dimainkan</option>
                    <option value="Tamat">Tamat</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="rating" className={labelClass}>
                  Rating, boleh dikosongkan
                </label>
                <input
                  id="rating"
                  type="number"
                  placeholder="1 sampai 10"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: e.target.value })}
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-ink py-2.5 text-sm font-semibold text-panel transition-colors hover:bg-signal hover:text-ink"
              >
                Simpan ke koleksi
              </button>
            </div>
          </form>
        </aside>

        {/* Konten utama */}
        <section className="space-y-5">
          <div className="flex gap-2 rounded-2xl border border-line bg-panel p-2 shadow-sm">
            <input
              type="text"
              aria-label="Cari judul game"
              placeholder="Cari judul game di koleksi"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && muatGame(cari, filterStatus)
              }
              className="flex-1 rounded-xl bg-transparent px-3 text-sm outline-none placeholder:text-muted"
            />
            <button
              onClick={() => muatGame(cari, filterStatus)}
              className="rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-panel transition-colors hover:bg-signal hover:text-ink"
            >
              Cari
            </button>
          </div>

          {pesan.teks && (
            <p
              role="status"
              className={`rounded-xl border-l-4 bg-panel px-4 py-3 text-sm font-medium ${
                pesan.tipe === "error" ? "border-signal" : "border-done"
              }`}
            >
              {pesan.teks}
            </p>
          )}

          {loading ? (
            <p className="text-sm text-muted">Memuat data dari /api/koleksi…</p>
          ) : daftarGame.length === 0 ? (
            <p className="rounded-2xl border-2 border-dashed border-line py-16 text-center text-sm text-muted">
              Belum ada game yang cocok. Ubah kata kunci, pilih filter lain,
              atau tambahkan game baru.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {daftarGame.map((game) => (
                <article
                  key={game.id}
                  className="overflow-hidden rounded-2xl border border-line bg-panel shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Sampul: gambar jika ada, inisial sebagai cadangan */}
                  <div
                    className={`relative flex h-36 items-center justify-center ${WARNA_SAMPUL[game.id % WARNA_SAMPUL.length]}`}
                  >
                    <span className="font-display text-5xl font-bold opacity-90">
                      {inisial(game.judul)}
                    </span>
                    {game.gambar && (
                      <img
                        src={game.gambar}
                        alt={game.judul}
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                    <span
                      className={`absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-lg font-display text-lg font-bold shadow ${warnaSkor(game.rating)}`}
                      title={
                        game.rating
                          ? `Skor ${game.rating} dari 10`
                          : "Belum dinilai"
                      }
                    >
                      {game.rating ?? "–"}
                    </span>
                    <span className="absolute right-3 top-3 rounded-md bg-panel px-2 py-0.5 text-[11px] font-semibold text-ink shadow">
                      {game.platform}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-sm text-muted">{game.genre}</p>
                    <h3 className="font-display text-lg font-bold">
                      {game.judul}
                    </h3>

                    <div className="mt-4 space-y-3 border-t border-line pt-4">
                      {/* Status: pilih langsung */}
                      <div
                        role="group"
                        aria-label={`Status ${game.judul}`}
                        className="grid grid-cols-3 rounded-lg bg-deck p-0.5"
                      >
                        {STATUS.map((s) => (
                          <button
                            key={s}
                            onClick={() => ubahStatus(game, s)}
                            disabled={game.status === s}
                            aria-pressed={game.status === s}
                            className={`rounded-md py-1.5 text-[11px] font-semibold transition-colors disabled:cursor-default ${
                              game.status === s
                                ? "bg-ink text-panel"
                                : "text-muted hover:text-ink"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>

                      {/* Skor + hapus */}
                      <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-xs font-semibold text-muted">
                          Skor
                          <select
                            value={game.rating ?? ""}
                            onChange={(e) =>
                              ubahRating(
                                game,
                                e.target.value === ""
                                  ? null
                                  : Number(e.target.value),
                              )
                            }
                            className="rounded-lg border border-line bg-deck/40 px-2 py-1.5 text-sm font-semibold tabular-nums text-ink outline-none focus:border-ink"
                          >
                            <option value="">–</option>
                            {Array.from({ length: 10 }, (_, i) => i + 1).map(
                              (n) => (
                                <option key={n} value={n}>
                                  {n}
                                </option>
                              ),
                            )}
                          </select>
                          dari 10
                        </label>
                        <button
                          onClick={() => handleHapus(game)}
                          aria-label={`Hapus ${game.judul}`}
                          title="Hapus dari koleksi"
                          className="rounded-lg p-2 text-muted transition-colors hover:bg-deck hover:text-ink"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M3 6h18" />
                            <path d="M8 6V4h8v2" />
                            <path d="M19 6l-1 14H6L5 6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
