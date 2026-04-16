import { Reveal } from "./reveal";

function IconMba40({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M24 10v4M24 34v4M10 24h4M34 24h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="24"
        cy="24"
        r="9"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="24" cy="24" r="3" fill="currentColor" />
      <path
        d="M33 15c2 2 3 4.5 3 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect x="34" y="11" width="5" height="6" rx="1" fill="currentColor" />
      <circle cx="36.5" cy="13" r="0.8" fill="#ffffff" />
    </svg>
  );
}

function IconOutcome({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M14 28l6-6 4 4 10-10"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 16h6v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconGlobe({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="2" />
      <path
        d="M14 24h20M24 14c3 3 3 17 0 20M24 14c-3 3-3 17 0 20"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function IconResearch({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M18 30l4-12 4 5 6-11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="30" r="2" fill="currentColor" />
    </svg>
  );
}

function IconIndustry({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M16 32V20h6v12M22 32V16h10v16M32 32V22h6v10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M14 32h22" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function IconCareer({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M16 30c3-6 13-6 16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="18" r="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M18 34h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const advantages = [
  { title: "MBA 4.0", Icon: IconMba40 },
  { title: "Outcome-Based Education", Icon: IconOutcome },
  { title: "Global Exposure", Icon: IconGlobe },
  { title: "Research Excellence", Icon: IconResearch },
  { title: "Industry Integration", Icon: IconIndustry },
  { title: "Proven Career Success", Icon: IconCareer },
] as const;

export function AboutAmity() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-b border-brand/[0.07] bg-gradient-to-b from-mist/50 via-surface to-background py-10 sm:py-12 lg:py-14"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        aria-hidden
      >
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-brand/[0.06] blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-px w-[min(100%,72rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-brand/10 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/10 bg-surface/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand/75 shadow-sm backdrop-blur-sm">
              <span
                className="h-1.5 w-8 rounded-full bg-gradient-to-r from-accent to-accent-deep"
                aria-hidden
              />
              About Amity Pune
            </div>
            <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-brand sm:text-4xl lg:text-[2.2rem] lg:leading-[1.1]">
              Globally benchmarked management education in the heart of Pune
            </h2>
            <div className="mt-4 space-y-3 border-l-2 border-accent/70 pl-4 text-[0.95rem] leading-snug text-muted sm:text-base sm:leading-relaxed">
              <p>
                <strong className="font-bold text-brand">
                  Amity Global Business School (AGBS) Pune
                </strong>{" "}
                is part of Amity’s national network of business schools known for
                contemporary curriculum, experienced faculty, and a campus culture that
                balances academic rigour with professional readiness.
              </p>
              <p>
                Our programmes —{" "}
                <strong className="text-brand">BBA with GPBA (3 years)</strong> and{" "}
                <strong className="text-brand">MBA with PGPM (2 years)</strong> — connect
                classroom learning to what employers expect from day one, with mentorship,
                corporate interactions, and placement support across consulting, finance,
                marketing, HR, and operations.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="relative flex h-full min-h-[12rem] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-brand/[0.09] bg-surface p-1 shadow-[0_24px_60px_-28px_rgba(10,35,66,0.28)] ring-1 ring-brand/[0.04] sm:min-h-[14rem] sm:rounded-[1.65rem]">
              <div
                className="pointer-events-none absolute inset-0 rounded-[1.4rem] bg-gradient-to-br from-mist/90 via-background to-mist/40 sm:rounded-[1.55rem]"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -right-16 top-10 h-48 w-48 rounded-full bg-accent/20 blur-2xl"
                aria-hidden
              />
              <div className="relative flex flex-1 flex-col items-center justify-end pt-5 sm:pt-6">
                <img
                  src="/about-welcome.png"
                  alt="Amity Pune students"
                  className="relative z-[1] max-h-[min(18rem,52vw)] w-[88%] max-w-lg object-contain object-bottom drop-shadow-[0_20px_40px_rgba(10,35,66,0.2)] sm:max-h-[min(22rem,48vw)]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="relative z-[1] flex flex-wrap items-center justify-center gap-2 px-3 pb-3 pt-1.5 sm:gap-2.5 sm:px-4 sm:pb-4">
                <span className="rounded-full border border-brand/10 bg-surface/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand shadow-sm backdrop-blur-sm sm:text-xs">
                  BBA + GPBA
                </span>
                <span className="rounded-full border border-brand/10 bg-surface/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand shadow-sm backdrop-blur-sm sm:text-xs">
                  MBA + PGPM
                </span>
                <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-accent shadow-sm sm:text-xs">
                  Pune campus
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto mt-10 sm:mt-12">
          <Reveal delay={0.04}>
            <div className="relative">
              <div
                className="pointer-events-none absolute -left-16 top-0 h-44 w-44 rounded-full bg-accent/[0.11] blur-3xl"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-brand/[0.04] blur-3xl"
                aria-hidden
              />

              <div className="relative flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="text-balance text-xl font-bold tracking-tight text-brand sm:text-2xl">
                    The Amity Pune advantage
                  </h3>
                </div>
              </div>

              <ul
                className="mt-5 grid list-none grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 lg:gap-3"
                role="list"
              >
                {advantages.map((item, i) => {
                  const Icon = item.Icon;
                  const isFirst = i === 0;
                  return (
                    <li key={item.title}>
                      <Reveal delay={0.05 + i * 0.025}>
                        <article
                          className={[
                            "group relative flex min-h-0 items-center gap-3 rounded-[1.15rem] px-3.5 py-2.5 transition duration-300 sm:gap-3.5 sm:rounded-[1.25rem] sm:px-4 sm:py-3",
                            "bg-gradient-to-br from-mist/45 via-surface/70 to-mist/25",
                            "shadow-[0_1px_0_rgba(255,255,255,0.75)_inset]",
                            "ring-1 ring-brand/[0.04]",
                            "hover:from-mist/60 hover:via-surface hover:to-mist/35 hover:shadow-[0_14px_36px_-22px_rgba(10,35,66,0.18)] hover:ring-brand/[0.07]",
                            isFirst
                              ? "ring-accent/25 sm:ring-accent/30"
                              : "",
                          ].join(" ")}
                        >
                          <div
                            className={[
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-soft text-accent sm:h-10 sm:w-10",
                              isFirst
                                ? "shadow-md shadow-accent/15 ring-2 ring-accent/35 ring-offset-1 ring-offset-mist"
                                : "shadow-sm ring-1 ring-black/[0.03]",
                            ].join(" ")}
                          >
                            <Icon className="h-[1.2rem] w-[1.2rem] sm:h-[1.35rem] sm:w-[1.35rem]" />
                          </div>
                          <h4 className="min-w-0 flex-1 text-left text-[0.9375rem] font-bold leading-snug text-brand sm:text-base">
                            {item.title}
                          </h4>
                          <span
                            className="shrink-0 tabular-nums text-[10px] font-semibold text-brand/25 transition group-hover:text-brand/40 sm:text-[11px]"
                            aria-hidden
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </article>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
