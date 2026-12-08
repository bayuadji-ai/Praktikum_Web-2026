import Link from 'next/link';
import { Chakra_Petch, IBM_Plex_Sans } from 'next/font/google';
import NavLink from './components/NavLink';
import './globals.css';

const display = Chakra_Petch({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-chakra' });
const body = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex' });

export const metadata = {
  title: 'GameVault, Tugas Modul 4 Praktikum Web',
  description: 'Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-deck font-sans text-ink antialiased">
        <nav className="bg-ink">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold text-panel">
              <span className="h-3 w-3 bg-signal" aria-hidden="true" />
              GameVault
            </Link>
            <div className="flex items-center gap-6">
              <NavLink href="/">Koleksi</NavLink>
              <NavLink href="/jelajah">Jelajah</NavLink>
              <a
                href="/api/koleksi"
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 text-sm font-medium text-panel/60 transition-colors hover:text-panel"
              >
                JSON API
              </a>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}