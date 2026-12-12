# Inventaris Barang Lab (Tugas Terstruktur Pertemuan 5)

Aplikasi pencatatan barang laboratorium untuk mengelola stok, lokasi, dan ketersediaan barang. Dibuat sebagai tugas terstruktur Praktikum Web, Universitas Pasundan, menggunakan Next.js, Prisma ORM, dan Supabase (PostgreSQL).

## Fitur

- **Create:** tambah barang (nama, lokasi, jumlah, tanggal masuk)
- **Read:** daftar barang dengan label stok **Habis** (0), **Menipis** (1 sampai 3), dan **Cukup** (lebih dari 3)
- **Update:** edit data barang lewat panel yang menutup otomatis setelah disimpan
- **Status ketersediaan:** tandai barang tersedia atau tidak tersedia
- **Delete:** hapus barang dengan konfirmasi terlebih dahulu
- **Pencarian:** cari berdasarkan nama atau lokasi (tidak membedakan huruf besar dan kecil)
- Validasi input di sisi server

## Model Data

```prisma
model Barang {
  id           Int      @id @default(autoincrement())
  namaBarang   String
  lokasi       String
  jumlah       Int      @default(1)
  tersedia     Boolean  @default(true)
  tanggalMasuk DateTime
  createdAt    DateTime @default(now())
}
```

## Teknologi

- Next.js 16 (App Router), React, dan TypeScript
- Tailwind CSS
- Prisma ORM 6
- Supabase (PostgreSQL)

## Struktur Utama

```
prisma/schema.prisma      Model tabel Barang
src/lib/prisma.ts         Singleton Prisma Client
src/app/actions.ts        Server Actions: getBarang (dengan pencarian), createBarang,
                          updateBarang, toggleTersedia, deleteBarang
src/app/page.tsx          Halaman utama (Server Component)
src/app/aksi-barang.tsx   Panel Edit dan Hapus (Client Component)
```

## Cara Menjalankan

1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Buat proyek di [Supabase](https://supabase.com), lalu buat file `.env` di root proyek (lihat bagian Variabel Lingkungan).
3. Buat tabel di database dan generate Prisma Client:
   ```bash
   npx prisma db push
   ```
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
5. Buka http://localhost:3000

## Variabel Lingkungan

```env
DATABASE_URL="postgresql://postgres.PROJECT-REF:PASSWORD@HOST.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.PROJECT-REF:PASSWORD@HOST.pooler.supabase.com:5432/postgres"
```

- Ganti `PROJECT-REF`, `PASSWORD`, dan `HOST` sesuai connection string proyek Anda (tanpa tanda kurung siku).
- `DATABASE_URL` (port 6543) untuk kueri aplikasi, `DIRECT_URL` (port 5432) untuk perintah Prisma CLI.

> File `.env` tidak disertakan di repositori.

## Catatan Teknis

- Pencarian memakai form `GET` sehingga kata kunci tersimpan di URL (`?q=...`) dan hasilnya diproses di server dengan `contains` pada Prisma.
- Prisma dipasang pada versi 6 (`prisma@6` dan `@prisma/client@6`).
- Pengaturan `cacheComponents` pada Next.js dimatikan karena alur data proyek ini memakai Server Component klasik dengan `revalidatePath`.

## Penulis

Bayu Adji Prakoso, NPM 243040040, Kelas D, Praktikum Web (IF21W0508)
