import { Reveal } from "./reveal";

const eventImages = [
  "/events/dummy-1.svg",
  "/events/dummy-2.svg",
  "/events/dummy-3.svg",
];

export function Events() {
  return (
    <section
      id="events"
      className="border-b border-brand/[0.08] bg-gradient-to-b from-background via-mist/25 to-accent/12 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Events
          </p>
          <h2 className="mt-3 text-2xl font-bold text-brand sm:text-3xl">
            Stay connected — programmes, interactions, and admissions touchpoints
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Events are a great way to experience Amity’s learning culture. Register
            your interest via the enquiry form and we’ll share schedules and next
            steps.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {eventImages.map((src, i) => (
            <Reveal key={src} delay={0.08 * i}>
              <figure className="overflow-hidden rounded-2xl border border-brand/10 bg-surface shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="relative aspect-[4/3] bg-brand/5">
                  <img
                    src={src}
                    alt=""
                    role="presentation"
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
