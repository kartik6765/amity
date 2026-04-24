import { Reveal } from "./reveal";

function IconFaculty({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M18 30c0-3 2.5-5 6-5s6 2 6 5M15 18c0-2 1.5-3.5 3.5-3.5S22 16 22 18M26 18c0-2 1.5-3.5 3.5-3.5S33 16 33 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M24 8v4M24 8l2.5 2M24 8l-2.5 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconFlexibleCredit({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M10 24h28M14 20l-4 4 4 4M34 28l4-4-4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconGlobeExposure({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="2" />
      <path
        d="M14 24h20M24 14c3 3 3 17 0 20M24 14c-3 3-3 17 0 20"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <ellipse cx="24" cy="24" rx="14" ry="5" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
    </svg>
  );
}

function IconCareerCounsel({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M24 14c-3 0-5 2-5 5v8h10v-8c0-3-2-5-5-5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16 34c2-4 5.5-6 8-6s6 2 8 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconExperiential({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <rect
        x="14"
        y="16"
        width="20"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M18 22h8M18 26h12M18 30h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="20" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconIndustrySpeaker({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M18 30V20h12v10M18 20l6-4 6 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="14" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M14 34h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconIncubator({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M24 10c-4 4-6 8-6 12a6 6 0 0 0 12 0c0-4-2-8-6-12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="26" r="2.5" fill="currentColor" />
      <path
        d="M18 34h12M20 38h8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSpecializations({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path
        d="M24 12v8M24 28v8M12 24h8M28 24h8M15 15l6 6M27 27l6 6M33 15l-6 6M21 27l-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconPathwayHigher({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
      <path d="M14 34h6v-6h8v6h6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="24" cy="16" r="6" stroke="currentColor" strokeWidth="2" />
      <path
        d="M18 24h12M20 20h8M20 28h8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const advantages = [
  {
    title: "World-Class Faculty Excellence",
    body: "Learn from faculty who have developed 5,000+ case studies purchased by top institutions including MIT, Harvard, McKinsey, and KPMG across 110 nations.",
    Icon: IconFaculty,
  },
  {
    title: "Flexible Credit System",
    body: "Choose from a diverse range of credit courses that facilitate cross-functional learning and allow you to customize your educational journey.",
    Icon: IconFlexibleCredit,
  },
  {
    title: "Global Exposure",
    body: "Participate in our 5-week study abroad program at Amity campuses in London, New York, Dubai, or Singapore.",
    Icon: IconGlobeExposure,
  },
  {
    title: "Personalized Career Counseling",
    body: "Receive expert guidance from dedicated faculty mentors to help you choose and navigate the right career path.",
    Icon: IconCareerCounsel,
  },
  {
    title: "Experiential Learning",
    body: "Engage with live projects, case studies, consulting assignments, and collaborative learning experiences that bridge theory and practice.",
    Icon: IconExperiential,
  },
  {
    title: "Extensive Industry Interaction",
    body: "Benefit from over 2,000 webinars conducted with industry leaders, along with regular guest lectures, workshops, and corporate visits.",
    Icon: IconIndustrySpeaker,
  },
  {
    title: "Amity Innovation Incubator",
    body: "Turn your entrepreneurial dreams into reality with dedicated support and mentorship for startup ventures.",
    Icon: IconIncubator,
  },
  {
    title: "Diverse Specializations",
    body: "Select from a wide range of specializations, from conventional disciplines to future-focused areas like Business Analytics and Digital Marketing.",
    Icon: IconSpecializations,
  },
  {
    title: "Pathway to Higher Education",
    body: "Leverage the Amity advantage for seamless progression to advanced programs at Amity campuses worldwide.",
    Icon: IconPathwayHigher,
  },
] as const;

function advantageTileVariant(i: number): "light" | "accent" {
  const row = Math.floor(i / 3);
  const col = i % 3;
  return (row + col) % 2 === 1 ? "accent" : "light";
}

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
        <div className="absolute bottom-0 left-1/2 h-px w-[min(100%,90rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-brand/10 to-transparent" />
      </div>

      <div className="page-container relative">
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
                Amity Pune is a well-renowned Business School, located in the heart of Pune
                city. At Amity Pune our students tend to acquire in-depth knowledge from our
                pool of seasoned faculty members; alongside special guest lectures, delivered
                by the corporate blue-chips, during interactive discussions with our students.
                Our management training module generally revolves around recent case studies.
              </p>
              <p>
                Our programmes —{" "}
                <strong className="text-brand">GPBA + BBA (3 years)</strong> and{" "}
                <strong className="text-brand">PGPM + MBA (2 years)</strong> — connect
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
                  GPBA + BBA
                </span>
                <span className="rounded-full border border-brand/10 bg-surface/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand shadow-sm backdrop-blur-sm sm:text-xs">
                  PGPM + MBA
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

              <div className="relative space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">
                  The Amity Pune advantage
                </p>
                <h3 className="text-balance text-xl font-bold tracking-tight text-brand sm:text-2xl lg:text-3xl">
                  Why choose Amity Pune?
                </h3>
              </div>

              <ul
                className="mt-6 grid list-none grid-cols-1 items-stretch gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-4"
                role="list"
              >
                {advantages.map((item, i) => {
                  const Icon = item.Icon;
                  const variant = advantageTileVariant(i);
                  return (
                    <li key={item.title} className="h-full min-h-0">
                      <Reveal
                        delay={0.04 + i * 0.02}
                        className="block h-full min-h-0"
                      >
                        <article
                          className={[
                            "flex h-full min-h-0 flex-col gap-3 rounded-2xl border border-brand/[0.08] p-5 shadow-sm ring-1 ring-brand/[0.03] transition duration-200 sm:p-6",
                            "hover:border-brand/15 hover:shadow-md",
                            variant === "accent"
                              ? "bg-accent/10"
                              : "bg-surface",
                          ].join(" ")}
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-soft text-accent shadow-sm ring-1 ring-black/[0.04]">
                            <Icon className="h-7 w-7" />
                          </div>
                          <h4 className="shrink-0 text-base font-bold leading-snug text-brand sm:text-lg">
                            {item.title}
                          </h4>
                          <div className="h-px w-10 shrink-0 bg-accent/60" aria-hidden />
                          <p className="min-h-0 flex-1 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                            {item.body}
                          </p>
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
