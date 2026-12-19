import { useState } from "react";

const DAFTAR_FILTER = ["Semua", "Pemasukan", "Pengeluaran"];

function TransaksiList({ transaksi, onDeleteTransaksi }) {
  const [filter, setFilter] = useState("Semua");

  const tampil = transaksi.filter(
    (t) => filter === "Semua" || t.type === filter,
  );

  return (
    <div>
      <div className="baris">
        {DAFTAR_FILTER.map((nama) => (
          <button
            key={nama}
            type="button"
            className={`tombol tombol-filter${filter === nama ? " aktif" : ""}`}
            onClick={() => setFilter(nama)}
          >
            {nama}
          </button>
        ))}
      </div>

      {tampil.length === 0 ? (
        <p className="kosong">Tidak ada transaksi pada kategori ini.</p>
      ) : (
        <ul className="daftar-transaksi">
          {tampil.map((t) => (
            <li key={t.id} className="item-transaksi">
              <span className="judul-transaksi">{t.title}</span>
              <span className={`badge badge-${t.type}`}>{t.type}</span>
              <span className="nominal">
                Rp {t.amount.toLocaleString("id-ID")}
              </span>
              <button
                type="button"
                className="tombol-hapus"
                onClick={() => onDeleteTransaksi(t.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransaksiList;
