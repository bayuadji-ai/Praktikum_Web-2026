# GameVault

Aplikasi web untuk mengelola koleksi game pribadi, dibuat dengan **Next.js 16 (App Router)** sebagai Tugas Terstruktur Modul 4 Praktikum Web: _Data Fetching & Route Handlers (API)_.

GameVault punya dua bagian utama:

- **Koleksi**: mencatat game milik sendiri (judul, genre, platform, status, skor, gambar sampul). Datanya dikelola lewat API buatan sendiri di `/api/koleksi`.
- **Jelajah**: menampilkan game PC gratis terpopuler dari API publik [FreeToGame](https://www.freetogame.com/api-doc), lengkap dengan halaman detail tiap game.

## Identitas

|             |                                          |
| ----------- | ---------------------------------------- |
| Nama        | Bayu Adji Prakoso                        |
| NPM         | 243040040                                |
| Mata Kuliah | IF21W0508 – Praktikum Web                |
| Modul       | 4 – Data Fetching & Route Handlers (API) |

## Fitur

**Halaman Koleksi (`/`)** – Client Component

- Menampilkan koleksi game dalam bentuk kartu, dengan statistik jumlah game per status.
- Menambah game baru lewat form (POST).
- Mencari judul dan memfilter berdasarkan status (Wishlist, Dimainkan, Tamat).
- Mengubah status dan skor langsung dari kartu (PATCH).
- Menghapus game dengan konfirmasi (DELETE).
- Game tanpa gambar otomatis menampilkan inisial judul sebagai sampul.

**Halaman Jelajah (`/jelajah`)** – Server Component

- Mengambil daftar game populer dari API publik FreeToGame dengan `async/await`.
- Dilengkapi `loading.js` (tampilan saat memuat) dan `error.js` (tampilan saat gagal).

**Halaman Detail (`/jelajah/[id]`)** – Server Component

- Menampilkan detail satu game: deskripsi, developer, screenshot, dan spesifikasi minimum PC.
- ID yang tidak valid atau tidak terdaftar menampilkan halaman 404 melalui `notFound()`.

## Teknologi

- Next.js 16 (App Router, Turbopack)
- React
- Tailwind CSS v4
- API publik FreeToGame
- Postman (pengujian endpoint)

## Struktur Folder

```
praktikum-web-tugas4/
├── lib/
│   └── koleksiStore.js            # Penyimpanan data koleksi di memori server
└── app/
    ├── layout.js                  # Navbar dan font untuk semua halaman
    ├── page.js                    # Halaman Koleksi
    ├── globals.css                # Warna dan pengaturan dasar Tailwind
    ├── components/
    │   ├── KoleksiGameClient.js   # Antarmuka koleksi (Client Component)
    │   └── NavLink.js             # Penanda menu aktif di navbar
    ├── jelajah/
    │   ├── page.js                # Daftar game dari API publik
    │   ├── loading.js
    │   ├── error.js
    │   └── [id]/
    │       ├── page.js            # Detail game dari API publik
    │       ├── loading.js
    │       ├── error.js
    │       └── not-found.js
    └── api/
        └── koleksi/
            ├── route.js           # GET (daftar) dan POST
            └── [id]/
                └── route.js       # GET (detail), PATCH, dan DELETE
```

## Cara Menjalankan

Pastikan **Node.js versi 20.9 atau lebih baru** sudah terpasang.

```bash
git clone <link-repository>
cd praktikum-web-tugas4
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Dokumentasi API

Base URL: `http://localhost:3000/api/koleksi`

| Method | Endpoint                    | Keterangan                  | Status Sukses | Status Gagal |
| ------ | --------------------------- | --------------------------- | ------------- | ------------ |
| GET    | `/api/koleksi`              | Ambil semua game            | 200           | –            |
| GET    | `/api/koleksi?cari=valo`    | Cari berdasarkan judul      | 200           | –            |
| GET    | `/api/koleksi?status=Tamat` | Filter berdasarkan status   | 200           | –            |
| GET    | `/api/koleksi/:id`          | Ambil detail satu game      | 200           | 404          |
| POST   | `/api/koleksi`              | Tambah game baru            | 201           | 400          |
| PATCH  | `/api/koleksi/:id`          | Ubah status dan/atau rating | 200           | 400, 404     |
| DELETE | `/api/koleksi/:id`          | Hapus game                  | 200           | 404          |

### Aturan Validasi

| Field      | Aturan                                                     |
| ---------- | ---------------------------------------------------------- |
| `judul`    | Wajib diisi                                                |
| `genre`    | Wajib diisi                                                |
| `platform` | `PC`, `Mobile`, atau `Konsol` (default `PC`)               |
| `status`   | `Wishlist`, `Dimainkan`, atau `Tamat` (default `Wishlist`) |
| `rating`   | Bilangan bulat 1–10, atau `null`                           |
| `gambar`   | URL yang diawali `http://` atau `https://`, atau `null`    |

Body yang bukan JSON valid juga ditolak dengan **400 Bad Request**.

### Contoh Request

**POST /api/koleksi**

```json
{
  "judul": "Warframe",
  "genre": "Shooter",
  "platform": "PC",
  "status": "Wishlist",
  "gambar": "https://cdn.akamai.steamstatic.com/steam/apps/230410/header.jpg"
}
```

Response `201 Created`:

```json
{
  "pesan": "Game berhasil ditambahkan ke koleksi.",
  "data": {
    "id": 9,
    "judul": "Warframe",
    "genre": "Shooter",
    "platform": "PC",
    "status": "Wishlist",
    "rating": null,
    "gambar": "https://cdn.akamai.steamstatic.com/steam/apps/230410/header.jpg"
  }
}
```

**PATCH /api/koleksi/3**

```json
{ "status": "Dimainkan", "rating": 9 }
```

Contoh response gagal `400 Bad Request`:

```json
{
  "pesan": "Validasi gagal.",
  "errors": ["judul wajib diisi", "genre wajib diisi"]
}
```

Contoh response `404 Not Found`:

```json
{ "pesan": "Game dengan ID 999 tidak ditemukan." }
```

## Catatan

- Data koleksi disimpan di memori server (`globalThis`), belum memakai database. Data akan kembali ke 8 game awal setiap server di-restart.
- Gambar sampul game diambil dari CDN Steam. Valorant dan Mobile Legends sengaja tidak diberi gambar untuk menunjukkan tampilan cadangan berupa inisial judul.
- Seluruh endpoint telah diuji menggunakan Postman, termasuk skenario gagal (400 dan 404).
