import Link from "next/link";
import {
  SITE_ADDRESS_LINES,
  SITE_ADDRESS_MAPS_URL,
  SITE_EMAIL,
  SITE_PHONES,
} from "@/lib/site-contact";

const quickLinks = [
  { href: "/#about", label: "About" },
  { href: "/#programs", label: "Programmes" },
  { href: "/scholarship/", label: "Scholarship" },
  { href: "/contact/", label: "Contact" },
] as const;

function ColTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-surface/45">
      {children}
    </p>
  );
}

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-brand py-8 text-surface sm:py-10"
    >
      <div className="page-container">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-6 xl:gap-10">
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-bold leading-snug text-surface sm:text-base">
              Amity Global Business School, Pune
            </p>
            <p className="mt-1.5 text-xs text-surface/60 sm:text-sm">
              GPBA + BBA · PGPM + MBA
            </p>
            <p className="mt-3 text-xs leading-relaxed text-surface/70 sm:text-sm">
              Industry-led programmes, placement assistance, and global exposure.
            </p>
          </div>

          <nav
            className="min-w-0 sm:col-span-1"
            aria-label="Footer quick links"
          >
            <ColTitle>Explore</ColTitle>
            <ul className="flex flex-col gap-2 text-sm font-semibold">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-surface/90 transition hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 sm:col-span-1">
            <ColTitle>Contact</ColTitle>
            <ul className="space-y-2 text-sm text-surface/90">
              {SITE_PHONES.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="font-medium transition hover:text-accent"
                  >
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="mt-3 block break-words text-sm font-medium text-surface/90 transition hover:text-accent"
            >
              {SITE_EMAIL}
            </a>
          </div>

          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <ColTitle>Campus</ColTitle>
            <a   href={SITE_ADDRESS_MAPS_URL} target="_blanck">
            <address className="not-italic text-sm leading-relaxed text-surface/80">
              {SITE_ADDRESS_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            </a>
            
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-4 text-center text-[11px] text-surface/50 sm:text-left">
          © {new Date().getFullYear()} Amity Global Business School Pune. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
