import { Reveal } from "./reveal";

const items = [
  {
    quote:
      "I truly experienced significant growth at Amity Pune. The faculty believed in my potential, and my peers and I created lasting memories through events and learning together.",
    name: "Gargie Dsouza",
    role: "Faculty of Management Studies (FMS) — Delhi",
  },
  {
    quote:
      "I am incredibly grateful for my experience at Amity Pune, where my MBA shaped my career. I owe a lot to the campus placement ecosystem and the mentoring along the way.",
    name: "Monica Sahu",
    role: "Quadrant Knowledge Solutions",
  },
  {
    quote:
      "I attribute much of my success to the strong foundation from my undergraduate years at Amity Pune. The curriculum and faculty prepared me to face challenges at IIM.",
    name: "Vishakha Jitendra Jain",
    role: "Indian Institute of Management (IIM) Kashipur",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="border-b border-brand/10 bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Student testimonials
          </p>
          <h2 className="mt-3 text-2xl font-bold text-brand sm:text-3xl">
            Voices from Amitians — outcomes shaped by mentorship and rigour
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={0.08 * i}>
              <figure className="h-full rounded-2xl border border-brand/10 bg-gradient-to-b from-background to-surface p-6 shadow-sm">
                <blockquote className="text-sm leading-relaxed text-muted sm:text-base">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-brand/10 pt-4">
                  <p className="text-base font-bold text-brand">{t.name}</p>
                  <p className="mt-1 text-sm text-muted">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
