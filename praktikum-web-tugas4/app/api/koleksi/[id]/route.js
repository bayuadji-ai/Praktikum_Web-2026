import { NextResponse } from "next/server";
import { getSemuaGame, setSemuaGame, STATUS } from "@/lib/koleksiStore";

function cariGame(id) {
  return getSemuaGame().find((g) => g.id === Number(id));
}

function tidakDitemukan(id) {
  return NextResponse.json(
    { pesan: `Game dengan ID ${id} tidak ditemukan.` },
    { status: 404 },
  );
}

// GET /api/koleksi/:id
export async function GET(_request, { params }) {
  const { id } = await params; // wajib await di Next.js 16
  const game = cariGame(id);
  if (!game) return tidakDitemukan(id);
  return NextResponse.json({ data: game }, { status: 200 });
}

// PATCH /api/koleksi/:id  -> ubah status dan/atau rating
export async function PATCH(request, { params }) {
  const { id } = await params;
  const game = cariGame(id);
  if (!game) return tidakDitemukan(id);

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

  const perubahan = {};
  const errors = [];

  if ("status" in body) {
    if (STATUS.includes(body.status)) perubahan.status = body.status;
    else errors.push(`status harus salah satu dari: ${STATUS.join(", ")}`);
  }
  if ("rating" in body) {
    const r = body.rating;
    if (r === null || (Number.isInteger(r) && r >= 1 && r <= 10))
      perubahan.rating = r;
    else errors.push("rating harus bilangan bulat 1-10 atau null");
  }

  if (errors.length > 0) {
    return NextResponse.json(
      { pesan: "Validasi gagal.", errors },
      { status: 400 },
    );
  }
  if (Object.keys(perubahan).length === 0) {
    return NextResponse.json(
      { pesan: "Tidak ada field yang diubah. Gunakan status atau rating." },
      { status: 400 },
    );
  }

  Object.assign(game, perubahan);
  return NextResponse.json(
    { pesan: "Data game berhasil diperbarui.", data: game },
    { status: 200 },
  );
}

// DELETE /api/koleksi/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  if (!cariGame(id)) return tidakDitemukan(id);

  setSemuaGame(getSemuaGame().filter((g) => g.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Game dengan ID ${id} berhasil dihapus dari koleksi.` },
    { status: 200 },
  );
}
