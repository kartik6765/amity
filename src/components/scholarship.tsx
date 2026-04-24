import Link from "next/link";
import { Reveal } from "./reveal";

export function Scholarship() {
  return (
    <section
      id="scholarship"
      className="border-b border-brand/[0.08] bg-gradient-to-b from-background via-mist/25 to-surface py-14 sm:py-16"
    >
      <div className="page-container">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Scholarship
          </p>
          <h2 className="mt-3 text-2xl font-bold leading-tight text-brand sm:text-3xl">
            Unlock opportunities with{" "}
            <span className="text-brand-soft">up to 100% scholarship</span>
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Scholarships are offered to support deserving candidates. Our admissions
            team will help you understand eligibility, documents required, and the
            next steps to apply.
          </p>
         
        </Reveal>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="animate-shimmer inline-flex items-center rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-brand shadow-sm sm:text-sm">
            Up to 100% Scholarship
          </span>
          <Link
            href="/scholarship/"
            className="inline-flex items-center rounded-full border border-brand/10 bg-background px-4 py-2 text-xs font-bold uppercase tracking-wide text-brand/80 transition hover:border-brand/20 hover:text-brand sm:text-sm"
          >
            Know more
          </Link>
        </div>
        {/* <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <Reveal delay={0.06}>
            <div className="h-full rounded-2xl border border-brand/10 bg-surface p-6 shadow-sm ring-1 ring-brand/[0.04] sm:p-7">
              

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Merit-based support",
                    body: "For strong academic profiles and overall performance.",
                  },
                  {
                    title: "Counselling included",
                    body: "Guidance on programme selection and the application journey.",
                  },
                  {
                    title: "Transparent guidance",
                    body: "Eligibility and documentation explained by the admissions team.",
                  },
                  {
                    title: "Fast follow-up",
                    body: "Submit enquiry to receive a callback from counsellors.",
                  },
                ].map((x) => (
                  <div
                    key={x.title}
                    className="rounded-2xl border border-brand/10 bg-gradient-to-b from-background to-surface p-5"
                  >
                    <p className="text-sm font-bold text-brand">{x.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {x.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="/contact" className="btn-accent px-5 py-3 text-sm">
                  Contact now
                </a>
                <a href="#top" className="btn-primary px-5 py-3 text-sm">
                  Apply via form
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full overflow-hidden rounded-2xl border border-brand/10 bg-brand text-surface shadow-sm ring-1 ring-brand/[0.06]">
              <div className="p-7">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                  Quick checklist
                </p>
                <h3 className="mt-3 text-xl font-bold leading-snug">
                  What you’ll typically need
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-surface/90">
                  {[
                    "Academic details and programme preference",
                    "ID proof and basic contact information",
                    "Supporting documents (as applicable)",
                    "One-to-one counselling call",
                  ].map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs text-surface/75">
                  Final scholarship decisions depend on policy and evaluation.
                </p>
              </div>
            </div>
          </Reveal>
        </div> */}
      </div>
    </section>
  );
}

