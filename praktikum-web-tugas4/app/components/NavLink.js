"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const aktif = pathname === href;

  return (
    <Link
      href={href}
      aria-current={aktif ? "page" : undefined}
      className={`border-b-2 py-1 text-sm font-medium transition-colors ${
        aktif
          ? "border-signal text-panel"
          : "border-transparent text-panel/60 hover:text-panel"
      }`}
    >
      {children}
    </Link>
  );
}
