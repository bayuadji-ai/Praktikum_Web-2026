"use client";

export default function ErrorJelajah({ error, reset }) {
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-line bg-panel p-8 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-signal font-display text-xl font-bold text-ink">
        !
      </div>
      <h2 className="font-display text-lg font-bold">
        Daftar game tidak bisa dimuat
      </h2>
      <p className="mt-2 text-sm text-muted">
        {error.message} Periksa koneksi internet, lalu muat ulang.
      </p>
      <button
        onClick={() => reset()}
        className="mt-5 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-panel transition-colors hover:bg-signal hover:text-ink"
      >
        Muat ulang
      </button>
    </div>
  );
}
