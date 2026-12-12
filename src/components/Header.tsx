"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/nav";

// With `trailingSlash: true` the current path ends in "/" (e.g. "/la-dzf/"),
// while navigation links are written without it.
function stripTrailingSlash(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

export default function Header() {
  const pathname = stripTrailingSlash(usePathname() ?? "/");
  const [open, setOpen] = useState(false);

  return (
    // The red band under the header echoes the flag (blue over red) and
    // separates the navigation from each page's blue title area.
    <header className="border-b-4 border-ht-red-500">
      {/* Official lockup — crest and institutional titling */}
      <div className="bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-3 text-ink no-underline hover:text-ink sm:gap-4"
            onClick={() => setOpen(false)}
          >
            {/* Decorative: the link text already names the institution. */}
            <Image
              src="/images/coat-of-arms-haiti.svg"
              alt=""
              width={80}
              height={64}
              priority
              className="h-11 w-auto shrink-0 sm:h-16"
            />
            <span className="border-l border-line pl-3 sm:pl-4">
              <span className="block text-xs font-bold tracking-[0.08em] text-muted uppercase">
                République d’Haïti
              </span>
              <span className="block text-base leading-tight font-bold text-ht-blue-800 sm:text-xl">
                Direction des Zones Franches
              </span>
              <span className="hidden text-sm text-muted sm:block">
                Ministère du Commerce et de l’Industrie
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-principal"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 border-2 border-ht-blue-700 px-3 text-base font-bold text-ht-blue-700 lg:hidden"
          >
            Menu
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Primary navigation */}
      <nav
        id="menu-principal"
        aria-label="Menu principal"
        className={`bg-ht-blue-700 ${open ? "block" : "hidden"} lg:block`}
      >
        <ul className="mx-auto flex w-full max-w-6xl flex-col px-4 sm:px-6 lg:flex-row lg:px-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href} className="border-b border-white/15 last:border-b-0 lg:border-b-0">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`block px-4 py-3 text-base font-bold text-white no-underline hover:bg-ht-blue-800 hover:text-white hover:underline lg:px-5 ${
                    // Current page: a white bar (left on mobile, bottom on
                    // desktop), so the state doesn't rely on colour alone.
                    isActive
                      ? "bg-ht-blue-800 shadow-[inset_4px_0_0_#fff] lg:shadow-[inset_0_-4px_0_#fff]"
                      : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
