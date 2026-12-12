import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: "Inventaris Barang Lab",
  description:
    "Pencatatan barang laboratorium: stok, lokasi, dan ketersediaan.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={archivo.variable}>
      <body className="bg-bench text-ink antialiased">{children}</body>
    </html>
  );
}
