"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#programs", label: "Programmes" },
  { href: "#recruiters", label: "Placements" },
  { href: "#visits", label: "Industry Visits" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#events", label: "Events" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-brand/15 bg-surface/95 shadow-sm backdrop-blur-md"
          : "border-transparent bg-surface/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="#top" className="shrink-0">
          <img
            src="/logo-amity-pune.png"
            alt="Amity Global Business School Pune"
            width={3000}
            height={381}
            className="max-h-9 w-auto"
          />
        </Link>

        <div className="hidden items-center gap-6 text-sm font-semibold tracking-wide text-brand md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-brand-soft"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#apply"
            className="hidden rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wide text-brand shadow-md transition hover:bg-accent-deep md:inline"
          >
            Apply
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand/15 text-brand md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Toggle menu</span>
            <span className="flex h-5 w-5 flex-col justify-center gap-[5px]">
              <span
                className={`block h-0.5 w-5 origin-center bg-brand transition-transform duration-200 ease-out ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-brand transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-0.5 w-5 origin-center bg-brand transition-transform duration-200 ease-out ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-hidden={!open}
        className={`border-t border-brand/10 bg-surface transition-[max-height,opacity] duration-300 ease-out md:hidden ${
          open
            ? "max-h-[min(32rem,calc(100dvh-5rem))] opacity-100"
            : "pointer-events-none max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-4 py-3 text-base font-semibold">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-2 py-2 text-brand hover:bg-background"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#apply"
            className="mt-2 rounded-full bg-accent px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-brand"
            onClick={() => setOpen(false)}
          >
            Apply now
          </a>
          <p className="mt-2 rounded-lg bg-accent/20 px-3 py-2 text-center text-xs font-bold uppercase tracking-wide text-brand">
            Up to 100% Scholarship
          </p>
        </div>
      </nav>
    </header>
  );
}
