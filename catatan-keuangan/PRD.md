# Product Requirements Document (PRD) — Catatan Keuangan Mandiri

## 1. Tujuan Produk

Aplikasi React untuk mencatat pemasukan dan pengeluaran pribadi, menyaring daftar
transaksi, dan menampilkan ringkasan saldo. Data tersimpan otomatis di browser.

## 2. Pembagian Modul Fitur (Iteratif)

### Iterasi 1: `src/components/TransaksiForm.jsx`

- Input teks keterangan (`title`), wajib diisi, maksimal 60 karakter.
- Input angka nominal (`amount`), wajib lebih dari 0.
- Dropdown jenis (`type`): `"Pemasukan"` atau `"Pengeluaran"`.
- Tombol submit nonaktif jika input tidak valid.
- Saat dikirim, memanggil prop `onAddTransaksi(newTransaksi)` lalu mengosongkan input.

### Iterasi 2: `src/components/TransaksiList.jsx`

- Menerima props: `transaksi` dan `onDeleteTransaksi`.
- Tiga tombol filter lokal: `"Semua"`, `"Pemasukan"`, `"Pengeluaran"`.
- Menampilkan nominal berformat Rupiah dan badge jenis.
- Menampilkan pesan informatif jika hasil filter kosong.

### Iterasi 3: `src/components/Ringkasan.jsx`

- Menerima prop `transaksi`.
- Menampilkan total pemasukan, total pengeluaran, dan saldo (pemasukan dikurangi pengeluaran).

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)

State array `transaksi` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:

```json
{
  "id": 1734230000000,
  "title": "Gaji praktikum",
  "amount": 150000,
  "type": "Pemasukan"
}
```

## 4. Kriteria Penerimaan

1. Pembaruan state wajib immutable (`[...transaksi, baru]`, `.filter()`).
2. Data tersimpan di `localStorage` dengan kunci `"keuangan-mandiri-transaksi"`.
3. Proyek lolos `npm run build` tanpa error maupun warning.
