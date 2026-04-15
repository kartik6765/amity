import { Reveal } from "./reveal";

export function AboutAmity() {
  return (
    <section id="about" className="border-b border-brand/10 bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            About Amity Pune
          </p>
          <h2 className="mt-3 text-2xl font-bold text-brand sm:text-3xl">
            Globally benchmarked management education in the heart of Pune
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              <strong className="text-brand">Amity Global Business School Pune</strong>{" "}
              is an established business school offering industry‑oriented{" "}
              <strong className="text-brand">BBA+GDBA</strong> and{" "}
              <strong className="text-brand">MBA+PGPM</strong> programmes designed
              to help you excel in real‑world business challenges — with dual
              specialisations across International Business, Marketing, Finance, HR,
              IT, Digital Marketing, and more.
            </p>
            <p>
              What sets Amity Pune apart is its extensive{" "}
              <strong className="text-brand">industry interface</strong> and
              experiential learning: corporate guest lectures, live projects,
              industrial visits, and interactions with senior leaders. The valued{" "}
              <strong className="text-brand">Study Abroad Programme</strong> adds a
              global perspective to your learning journey.
            </p>
            <p>
              With strong placement support through the Corporate Resource Centre
              (CRC), personalised career counselling, and structured industry
              exposure, Amity Pune combines academic rigour with practical learning
              on a modern campus — supported by experienced faculty and a dynamic
              curriculum.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "MBA 4.0 mindset",
              body: "Curriculum aligned with emerging technologies and future skills expected in modern workplaces.",
            },
            {
              title: "Outcome‑based learning",
              body: "Focus on application, case work, and higher‑order thinking beyond traditional credits alone.",
            },
            {
              title: "Global exposure",
              body: "Study abroad opportunity with international certification and cross‑cultural business perspective.",
            },
          ].map((c, i) => (
            <Reveal key={c.title} delay={0.06 * i}>
              <article className="h-full rounded-2xl border border-brand/10 bg-background p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <h3 className="text-lg font-bold text-brand">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
