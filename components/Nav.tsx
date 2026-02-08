"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/learn", label: "Concepts" },
  { href: "/practice", label: "Practice" },
  { href: "/cheatsheet", label: "Cheat Sheet" },
  { href: "/diagrams", label: "Diagrams" },
  { href: "/simulator", label: "Simulator" },
  { href: "/progress", label: "Progress" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-bg/95 backdrop-blur">
      <div className="max-w-4xl mx-auto px-4 flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
        <Link href="/" className="font-bold text-accent-cyan">
          Agriportance Prep
        </Link>
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={
              pathname === href || (href !== "/" && pathname.startsWith(href))
                ? "text-accent-amber"
                : "text-muted hover:text-white"
            }
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
