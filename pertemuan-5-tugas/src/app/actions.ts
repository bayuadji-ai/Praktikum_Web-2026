"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// READ + SEARCH
export async function getBarang(q?: string) {
  const keyword = (q ?? "").trim();
  return await prisma.barang.findMany({
    where: keyword
      ? {
          OR: [
            { namaBarang: { contains: keyword, mode: "insensitive" } },
            { lokasi: { contains: keyword, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

// CREATE
export async function createBarang(formData: FormData) {
  const namaBarang = String(formData.get("namaBarang") || "").trim();
  const lokasi = String(formData.get("lokasi") || "").trim();
  const jumlah = Number(formData.get("jumlah"));
  const tanggalMasuk = new Date(String(formData.get("tanggalMasuk") || ""));
  if (
    !namaBarang ||
    !lokasi ||
    !Number.isInteger(jumlah) ||
    jumlah < 0 ||
    isNaN(tanggalMasuk.getTime())
  )
    return;

  await prisma.barang.create({
    data: { namaBarang, lokasi, jumlah, tanggalMasuk },
  });
  revalidatePath("/");
}

// UPDATE (edit data)
export async function updateBarang(formData: FormData) {
  const id = Number(formData.get("id"));
  const namaBarang = String(formData.get("namaBarang") || "").trim();
  const lokasi = String(formData.get("lokasi") || "").trim();
  const jumlah = Number(formData.get("jumlah"));
  const tanggalMasuk = new Date(String(formData.get("tanggalMasuk") || ""));
  if (
    !id ||
    !namaBarang ||
    !lokasi ||
    !Number.isInteger(jumlah) ||
    jumlah < 0 ||
    isNaN(tanggalMasuk.getTime())
  )
    return;

  await prisma.barang.update({
    where: { id },
    data: { namaBarang, lokasi, jumlah, tanggalMasuk },
  });
  revalidatePath("/");
}

// UPDATE (toggle tersedia / tidak)
export async function toggleTersedia(formData: FormData) {
  const id = Number(formData.get("id"));
  const tersedia = formData.get("tersedia") === "true";
  if (!id) return;

  await prisma.barang.update({
    where: { id },
    data: { tersedia: !tersedia },
  });
  revalidatePath("/");
}

// DELETE
export async function deleteBarang(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.barang.delete({ where: { id } });
  revalidatePath("/");
}
