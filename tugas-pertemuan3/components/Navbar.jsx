'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/film', label: 'Jelajah Film' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b-2 border-neutral-900 bg-[#faf9f6]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-4">
        <Link
          href="/"
          className="font-display text-2xl font-black tracking-tight text-neutral-900"
        >
          Marquee<span className="text-red-600">.</span>
        </Link>
        <ul className="flex items-center gap-1">
          {daftarLink.map((item) => {
            const aktif =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                    aktif
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-red-600'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}