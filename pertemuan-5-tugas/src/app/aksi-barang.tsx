"use client";

import { useState } from "react";
import { deleteBarang, toggleTersedia, updateBarang } from "./actions";

type Props = {
  barang: {
    id: number;
    namaBarang: string;
    lokasi: string;
    jumlah: number;
    tersedia: boolean;
    tanggalMasuk: string; // format YYYY-MM-DD
  };
};

const input = "w-full rounded-sm border border-line bg-white px-3 py-2 text-sm";
const label = "mb-1 block text-sm font-medium";
const btn =
  "rounded-sm border border-ink/25 bg-white px-3.5 py-1.5 text-sm font-semibold hover:bg-bench disabled:opacity-60";
const btnActive =
  "rounded-sm border border-ink bg-ink px-3.5 py-1.5 text-sm font-semibold text-white";
const btnAccent =
  "rounded-sm border border-accent bg-white px-3.5 py-1.5 text-sm font-semibold text-accent hover:bg-accent hover:text-white";
const btnPrimary =
  "rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60";
const btnDangerOutline =
  "rounded-sm border border-danger/50 bg-white px-3.5 py-1.5 text-sm font-semibold text-danger hover:bg-danger hover:text-white";
const btnDanger =
  "rounded-sm bg-danger px-4 py-2 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60";

export function AksiBarang({ barang }: Props) {
  const [mode, setMode] = useState<"edit" | "hapus" | null>(null);
  const [pending, setPending] = useState(false);

  async function simpan(formData: FormData) {
    setPending(true);
    try {
      await updateBarang(formData);
      setMode(null); // balik ke tampilan awal setelah tersimpan
    } finally {
      setPending(false);
    }
  }

  async function hapus(formData: FormData) {
    setPending(true);
    try {
      await deleteBarang(formData);
    } finally {
      setPending(false);
    }
  }

  const toggle = (target: "edit" | "hapus") =>
    setMode((m) => (m === target ? null : target));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => toggle("edit")}
          aria-expanded={mode === "edit"}
          className={mode === "edit" ? btnActive : btn}
        >
          Edit
        </button>

        <form action={toggleTersedia}>
          <input type="hidden" name="id" value={barang.id} />
          <input
            type="hidden"
            name="tersedia"
            value={String(barang.tersedia)}
          />
          <button type="submit" className={barang.tersedia ? btn : btnAccent}>
            {barang.tersedia ? "Tandai tidak tersedia" : "Tandai tersedia"}
          </button>
        </form>
        
        <button
          type="button"
          onClick={() => toggle("hapus")}
          aria-expanded={mode === "hapus"}
          className={btnDangerOutline}
        >
          Hapus
        </button>
      </div>

      {mode === "edit" && (
        <form
          action={simpan}
          className="grid gap-3 border-t border-line pt-3 sm:grid-cols-2"
        >
          <input type="hidden" name="id" value={barang.id} />
          <div>
            <label htmlFor={`nama-${barang.id}`} className={label}>
              Nama barang
            </label>
            <input
              id={`nama-${barang.id}`}
              name="namaBarang"
              defaultValue={barang.namaBarang}
              required
              className={input}
            />
          </div>
          <div>
            <label htmlFor={`lokasi-${barang.id}`} className={label}>
              Lokasi
            </label>
            <input
              id={`lokasi-${barang.id}`}
              name="lokasi"
              defaultValue={barang.lokasi}
              required
              className={input}
            />
          </div>
          <div>
            <label htmlFor={`jumlah-${barang.id}`} className={label}>
              Jumlah
            </label>
            <input
              id={`jumlah-${barang.id}`}
              type="number"
              name="jumlah"
              min={0}
              defaultValue={barang.jumlah}
              required
              className={input}
            />
          </div>
          <div>
            <label htmlFor={`tgl-${barang.id}`} className={label}>
              Tanggal masuk
            </label>
            <input
              id={`tgl-${barang.id}`}
              type="date"
              name="tanggalMasuk"
              defaultValue={barang.tanggalMasuk}
              required
              className={input}
            />
          </div>
          <div className="flex gap-2 sm:col-span-2">
            <button type="submit" disabled={pending} className={btnPrimary}>
              {pending ? "Menyimpan..." : "Simpan perubahan"}
            </button>
            <button type="button" onClick={() => setMode(null)} className={btn}>
              Batal
            </button>
          </div>
        </form>
      )}

      {mode === "hapus" && (
        <form
          action={hapus}
          className="flex flex-wrap items-center gap-3 bg-danger/10 p-3"
        >
          <input type="hidden" name="id" value={barang.id} />
          <p className="flex-1 text-sm">
            Hapus “{barang.namaBarang}” secara permanen?
          </p>
          <button type="submit" disabled={pending} className={btnDanger}>
            {pending ? "Menghapus..." : "Ya, hapus"}
          </button>
          <button type="button" onClick={() => setMode(null)} className={btn}>
            Batal
          </button>
        </form>
      )}
    </div>
  );
}
