import { Geist, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata = {
  title: "Marquee — Katalog Film Pilihan",
  description:
    "Katalog film bergaya majalah, dibuat dengan Next.js App Router.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.className} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
          {children}
        </main>
        <footer className="border-t-2 border-neutral-900 py-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Marquee &copy; 2026 &mdash; Tugas Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}
