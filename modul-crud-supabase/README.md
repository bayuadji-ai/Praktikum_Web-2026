# Catatan Praktikum (Modul 5)

Aplikasi catatan sederhana untuk praktikum **Integrasi Database (ORM & CRUD)** pada mata kuliah Praktikum Web, Universitas Pasundan. Data disimpan permanen di database PostgreSQL (Supabase) melalui Prisma ORM.

## Fitur

- Menambah, menampilkan, mengubah, dan menghapus catatan (CRUD) lewat Server Actions Next.js
- Kategori catatan: Kuliah, Pribadi, atau Umum (nilai bawaan: Umum)
- Validasi input di sisi server
- Data tetap tersimpan setelah halaman di-refresh atau server di-restart

## Teknologi

- Next.js 16 (App Router) dan TypeScript
- Tailwind CSS
- Prisma ORM 6
- Supabase (PostgreSQL)

## Struktur Utama

```
prisma/schema.prisma     Model tabel Note
src/lib/prisma.ts        Singleton Prisma Client
src/app/actions.ts       Server Actions: getNotes, createNote, updateNote, deleteNote
src/app/page.tsx         Antarmuka daftar dan form catatan
```

## Cara Menjalankan

1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Buat file `.env` di root proyek (lihat `.env.example`) dan isi dengan connection string dari proyek Supabase Anda.
3. Sinkronkan skema ke database dan generate Prisma Client:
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

- `DATABASE_URL` memakai port 6543 (Transaction Pooler) untuk kueri aplikasi.
- `DIRECT_URL` memakai port 5432 tanpa `?pgbouncer=true`, dipakai Prisma CLI saat `db push`.

> File `.env` tidak disertakan di repositori.

## Penulis

Bayu Adji Prakoso, Praktikum Web (IF21W0508)
