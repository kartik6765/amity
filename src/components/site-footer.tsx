import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-brand/10 bg-brand py-12 text-surface sm:py-14"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Amity Global Business School Pune
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-surface/85 sm:text-base">
            Lead-focused admissions microsite. For official information, campus
            updates, and verified policies, also visit the Amity Pune web presence.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <a
              className="rounded-full bg-surface/10 px-4 py-2 font-semibold text-surface ring-1 ring-surface/15 transition hover:bg-surface/15"
              href="tel:+919205316560"
            >
              Call: +91 92053 16560
            </a>
            <a
              className="rounded-full bg-accent px-4 py-2 font-extrabold text-brand shadow-sm transition hover:bg-accent-deep"
              href="#apply"
            >
              Apply / Enquiry
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Quick links
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a className="text-surface/90 hover:text-surface" href="#about">
                  About Amity Pune
                </a>
              </li>
              <li>
                <a className="text-surface/90 hover:text-surface" href="#programs">
                  Programmes
                </a>
              </li>
              <li>
                <a className="text-surface/90 hover:text-surface" href="#recruiters">
                  Placements
                </a>
              </li>
              <li>
                <a className="text-surface/90 hover:text-surface" href="#events">
                  Events
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              References
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  className="text-surface/90 hover:text-surface"
                  href="https://pune.agbs.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Official Amity Pune site
                </a>
              </li>
              <li>
                <a
                  className="text-surface/90 hover:text-surface"
                  href="https://agbs.in/lp/Pune/"
                  target="_blank"
                  rel="noreferrer"
                >
                  AGBS Pune landing reference
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-surface/70">
              External links open in a new tab for your convenience.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-surface/15 px-4 pt-6 text-xs text-surface/70 sm:px-6 sm:text-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Amity Global Business School Pune. All rights reserved.</p>
          <p className="text-surface/70">
            Built for enquiries:{" "}
            <Link className="underline hover:text-surface" href="#apply">
              submit the form
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
