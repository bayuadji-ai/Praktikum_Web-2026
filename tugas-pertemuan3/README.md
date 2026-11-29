# Marquee — Katalog Film

Tugas Terstruktur **Modul 3: Pengenalan Next.js 16 & App Router**. Marquee adalah
katalog film bergaya majalah dengan halaman daftar yang bisa difilter berdasarkan
genre dan halaman detail untuk tiap film.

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
- `next/image` dan `next/font` (Playfair Display)

## Menjalankan Project

Prasyarat: Node.js versi 20.9 atau lebih baru dan koneksi internet saat pertama
kali dijalankan (untuk mengambil font dari Google Fonts).

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Daftar Halaman

| Alamat          | File                    | Keterangan                                         |
| --------------- | ----------------------- | -------------------------------------------------- |
| `/`             | `app/page.js`           | Beranda: film unggulan dan baris film per kategori |
| `/film`         | `app/film/page.js`      | Daftar film dengan filter genre                    |
| `/film/[id]`    | `app/film/[id]/page.js` | Detail film (Dynamic Route)                        |
| `/tentang`      | `app/tentang/page.js`   | Tentang aplikasi                                   |
| `/kontak`       | `app/kontak/page.js`    | Informasi kontak                                   |
| (tidak dikenal) | `app/not-found.js`      | Halaman 404 khusus                                 |

## Struktur Folder

```
app/
├── layout.js            # Root Layout (Navbar + footer)
├── page.js              # Beranda
├── not-found.js         # Halaman 404
├── tentang/page.js      # Halaman statis
├── kontak/page.js       # Halaman statis
└── film/
    ├── layout.js        # Nested Layout (banner koleksi film)
    ├── page.js          # Daftar film (Server Component)
    └── [id]/page.js     # Detail film (Dynamic Route)
components/
├── Navbar.jsx           # Client Component, Active Link (usePathname)
├── FilterGenre.jsx      # Client Component, filter genre (useState)
├── TombolFavorit.jsx    # Client Component, tombol daftar saya
├── KartuFilm.jsx        # Kartu poster film
├── BarisFilm.jsx        # Baris film yang bisa digeser
└── Poster.jsx           # Poster film (gambar, atau gradien jika tidak ada)
data/
└── film.js              # Data film
public/
└── posters/             # File poster, nama file = id film
```

## Pemenuhan Syarat Tugas

| Syarat                                                                | Implementasi                                |
| --------------------------------------------------------------------- | ------------------------------------------- |
| Root Layout + Active Link (`usePathname`)                             | `app/layout.js` dan `components/Navbar.jsx` |
| Minimal 3 halaman statis                                              | Beranda, Tentang, Kontak                    |
| 1 Nested Layout                                                       | `app/film/layout.js`                        |
| 1 Dynamic Route `[id]/page.js` dengan `await params` dan `notFound()` | `app/film/[id]/page.js`                     |
| `not-found.js`                                                        | `app/not-found.js`                          |
| Minimal 1 Client Component (`'use client'`)                           | `Navbar`, `FilterGenre`, `TombolFavorit`    |

## Data dan Poster

- Seluruh data film disimpan di `data/film.js` dalam bentuk array objek.
  Field `genre` berupa array sehingga satu film bisa memiliki beberapa genre.
- Poster disimpan di `public/posters/` dengan nama file sama persis dengan `id`
  film (contoh: `interstellar.jpg`). Film tanpa poster otomatis menampilkan
  gradien warna dan emoji.
- Sumber poster: ISI SUMBER POSTER (misal TMDB atau Wikipedia).
- Data tahun, durasi, dan rating bersifat referensi dan dimasukkan secara manual.

## Catatan

- `'use client'` hanya dipasang pada komponen yang membutuhkan interaksi.
  `app/film/page.js` tetap Server Component dan mengirim data ke `FilterGenre`
  lewat props.
- Pada halaman detail, `params` diambil dengan `await params`, dan `notFound()`
  dipanggil jika id film tidak ditemukan.
