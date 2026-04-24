import { Reveal } from "./reveal";

const programmes = [
  {
    name: "GPBA + BBA",
    duration: "3 Years",
    highlights: [
      "Marketing  / Human Resource / Finance / Family Business & Entrepreneurship / International Business /  Logistics / Information Technology / Business Intelligence & Data Analytics / Digital Marketing",
      "Eligibility: 10+2 (min. 50%)",
      "Selection: Essay Writing + Interview",
    ],
    id: "bba-gpba",
  },
  {
    name: "PGPM + MBA",
    duration: "2 Years",
    highlights: [
      "Marketing / Digital Marketing / Human Resource / Finance / Entrepreneurship /International Business / Transportation & Logistics / Information Technology / Production & Operations Management / Business Intelligence & Data Analytics / Operations & Supply Chain Management",
      "Eligibility: Graduation (min. 50%) with Class XII (min. 50%)",
      "Selection: Essay Writing + Interview",
    ],
    id: "mba-pgpm",
  },
];

export function Programmes() {
  return (
    <section
      id="programs"
      className="border-b border-brand/[0.08] bg-gradient-to-b from-mist via-surface to-background py-14 sm:py-16"
    >
      <div className="page-container">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Programmes offered
          </p>
          <h2 className="mt-3 text-2xl font-bold text-brand sm:text-3xl">
            Choose the pathway that matches your career ambition
          </h2>
          <p className="mt-3 max-w-3xl text-base text-muted sm:text-lg">
            Admissions are open for the upcoming academic cycle. Our team can help
            you understand eligibility, scholarships (including up to{" "}
            <strong className="text-brand">100% scholarship</strong> opportunities
            for deserving candidates), and documentation.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {programmes.map((p, i) => (
            <Reveal key={p.name} delay={0.08 * i}>
              <article
                id={p.id}
                className="flex h-full flex-col rounded-2xl border border-brand/10 bg-surface p-6 shadow-sm ring-1 ring-brand/5 scroll-mt-24"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-bold text-brand sm:text-2xl">
                    {p.name}
                  </h3>
                  <span className="rounded-full bg-accent/35 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand">
                    {p.duration}
                  </span>
                </div>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
                  {p.highlights.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <a
                    href="#apply"
                    className="btn-primary inline-flex w-full items-center justify-center px-4 py-3 text-sm sm:w-auto"
                  >
                    Enquire now
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
