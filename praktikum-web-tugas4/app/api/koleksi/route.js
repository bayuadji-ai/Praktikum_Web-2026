import { NextResponse } from "next/server";
import {
  getSemuaGame,
  setSemuaGame,
  PLATFORM,
  STATUS,
} from "@/lib/koleksiStore";

// GET /api/koleksi, /api/koleksi?cari=valo, /api/koleksi?status=Tamat
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = (searchParams.get("cari") || "").trim().toLowerCase();
  const status = (searchParams.get("status") || "").trim();

  let hasil = getSemuaGame();
  if (cari) {
    hasil = hasil.filter((g) => g.judul.toLowerCase().includes(cari));
  }
  if (status && status !== "Semua") {
    hasil = hasil.filter(
      (g) => g.status.toLowerCase() === status.toLowerCase(),
    );
  }

  return NextResponse.json(
    { total: hasil.length, data: hasil },
    { status: 200 },
  );
}

// POST /api/koleksi
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON tidak valid." },
      { status: 400 },
    );
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { pesan: "Body harus berupa objek JSON." },
      { status: 400 },
    );
  }

  const judul = typeof body.judul === "string" ? body.judul.trim() : "";
  const genre = typeof body.genre === "string" ? body.genre.trim() : "";
  const platform = body.platform || "PC";
  const status = body.status || "Wishlist";
  const rating = body.rating ?? null;
  const gambar =
    typeof body.gambar === "string" && body.gambar.trim() !== ""
      ? body.gambar.trim()
      : null;

  const errors = [];
  if (!judul) errors.push("judul wajib diisi");
  if (!genre) errors.push("genre wajib diisi");
  if (!PLATFORM.includes(platform))
    errors.push(`platform harus salah satu dari: ${PLATFORM.join(", ")}`);
  if (!STATUS.includes(status))
    errors.push(`status harus salah satu dari: ${STATUS.join(", ")}`);
  if (
    rating !== null &&
    (!Number.isInteger(rating) || rating < 1 || rating > 10)
  ) {
    errors.push("rating harus bilangan bulat 1-10 atau dikosongkan");
  }
  if (body.gambar != null && typeof body.gambar !== "string") {
    errors.push("gambar harus berupa teks URL");
  } else if (gambar && !/^https?:\/\//.test(gambar)) {
    errors.push("gambar harus URL yang diawali http:// atau https://");
  }

  if (errors.length > 0) {
    return NextResponse.json(
      { pesan: "Validasi gagal.", errors },
      { status: 400 },
    );
  }

  const daftar = getSemuaGame();
  const idBaru =
    daftar.length > 0 ? Math.max(...daftar.map((g) => g.id)) + 1 : 1;
  const gameBaru = {
    id: idBaru,
    judul,
    genre,
    platform,
    status,
    rating,
    gambar,
  };
  setSemuaGame([...daftar, gameBaru]);

  return NextResponse.json(
    { pesan: "Game berhasil ditambahkan ke koleksi.", data: gameBaru },
    { status: 201 },
  );
}
