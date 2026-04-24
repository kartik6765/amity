"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#bba-gpba", label: "GPBA + BBA" },
  { href: "#mba-pgpm", label: "PGPM + MBA" },
  // { href: "#visits", label: "Industry Visits" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "/scholarship/", label: "Scholarship" },
] as const;

function linkHref(
  item: (typeof links)[number],
  base: string,
) {
  return item.href.startsWith("/") ? item.href : `${base}${item.href}`;
}

export function Navbar() {
  const pathname = usePathname();
  const base = pathname === "/" ? "" : "/";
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
          ? "border-brand/10 bg-surface/92 shadow-[0_8px_30px_-12px_rgba(10,35,66,0.12)] backdrop-blur-md"
          : "border-transparent bg-surface/88 backdrop-blur-md"
      }`}
    >
      <div className="page-container flex items-center justify-between gap-3 py-3.5 md:py-4">
        <Link href="/" className="min-w-0 shrink">
          <img
            src="/logo-amity-pune.png"
            alt="Amity Global Business School Pune"
            width={3000}
            height={381}
            className="max-h-10 w-auto max-w-[min(100%,13.5rem)] object-contain object-left sm:max-h-11 sm:max-w-[17rem] md:max-w-none"
          />
        </Link>

        <div className="hidden items-center gap-5 text-base font-semibold tracking-wide text-brand lg:gap-6 xl:gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={linkHref(l, base)}
              className="transition-colors hover:text-brand-soft"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/contact/"
            className="btn-accent hidden px-5 py-2.5 text-sm md:inline"
          >
            Contact
          </Link>
          <button
            type="button"
            className="inline-flex h-12 min-h-12 w-12 min-w-12 shrink-0 items-center justify-center rounded-full border border-brand/15 text-base text-brand md:hidden"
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
        <div
          className="flex flex-col gap-0.5 px-[max(1rem,env(safe-area-inset-left))] py-3 pr-[max(1rem,env(safe-area-inset-right))] text-[1.05rem] font-semibold"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={linkHref(l, base)}
              className="rounded-lg px-2 py-3.5 text-brand hover:bg-background active:bg-background"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact/"
            className="btn-accent mt-2 px-4 py-3.5 text-center text-base"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
          <p className="mt-2 rounded-lg bg-accent/20 px-3 py-2.5 text-center text-sm font-bold uppercase tracking-wide text-brand">
            Up to 100% Scholarship
          </p>
        </div>
      </nav>
    </header>
  );
}
