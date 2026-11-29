# BacaKampus — Katalog Perpustakaan Mini

Project praktikum **Modul 3: Pengenalan Next.js 16 & App Router**, berisi katalog
buku perpustakaan mini dengan Root Layout, Nested Layout, Dynamic Route, dan
Client Component.

## Identitas

|             |                           |
| ----------- | ------------------------- |
| Nama        | Bayu Adji Prakoso         |
| NPM         | 243040040                 |
| Kelas       | D                         |
| Mata Kuliah | IF21W0508 — Praktikum Web |

## Teknologi

- Next.js (App Router) + JavaScript
- React
- Tailwind CSS
- ESLint

## Menjalankan Project

Prasyarat: Node.js versi 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Daftar Halaman

| Alamat          | File                    | Keterangan                                    |
| --------------- | ----------------------- | --------------------------------------------- |
| `/`             | `app/page.js`           | Beranda dan buku rekomendasi                  |
| `/buku`         | `app/buku/page.js`      | Katalog buku dengan filter kategori           |
| `/buku/[id]`    | `app/buku/[id]/page.js` | Detail buku (Dynamic Route)                   |
| `/tentang`      | `app/tentang/page.js`   | Informasi perpustakaan                        |
| `/kontak`       | `app/kontak/page.js`    | Jam layanan dan kontak pustakawan (Latihan 1) |
| (tidak dikenal) | `app/not-found.js`      | Halaman 404 khusus                            |

## Struktur Folder

```
app/
├── layout.js            # Root Layout (Navbar + footer)
├── page.js              # Beranda
├── not-found.js         # Halaman 404
├── tentang/page.js
├── kontak/page.js       # Latihan 1
└── buku/
    ├── layout.js        # Nested Layout (banner info peminjaman)
    ├── page.js          # Katalog (Server Component)
    └── [id]/page.js     # Detail buku
components/
├── Navbar.jsx           # Client Component, Active Link (usePathname)
├── FilterBuku.jsx       # Client Component, filter kategori (Latihan 2)
└── TombolSimpan.jsx     # Client Component, tombol simpan
data/
└── buku.js              # Data buku
```

## Pekerjaan Praktikum

- **Latihan 1:** halaman `/kontak`, menu Kontak di Navbar memakai `<Link>`, dan
  pengujian halaman 404 lewat `/buku/tidak-ada`.
- **Latihan 2:** komponen `FilterBuku` (`'use client'` dan `useState`) untuk
  menyaring buku berdasarkan kategori. `app/buku/page.js` tetap menjadi
  Server Component dan mengirim data lewat props.

## Catatan

- `'use client'` hanya dipasang di komponen yang butuh interaksi (`Navbar`,
  `FilterBuku`, `TombolSimpan`).
- Pada Dynamic Route, `params` diambil dengan `await params`, dan `notFound()`
  dipanggil jika buku tidak ditemukan.
