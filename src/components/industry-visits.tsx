import { Reveal } from "./reveal";

const visits = [
  {
    src: "/industry-visits/visit-1.png",
    alt: "Students on an industry visit at a financial markets institution",
    title: "Capital markets & institutions",
    caption:
      "Exposure to how markets, risk, and governance come together in the real economy.",
  },
  {
    src: "/industry-visits/visit-2.png",
    alt: "Student group at a port with container cranes during an industrial visit",
    title: "Ports & logistics",
    caption:
      "Seeing scale, coordination, and global movement of goods up close on site.",
  },
  {
    src: "/industry-visits/visit-3.png",
    alt: "Students at a manufacturing facility entrance during an industry visit",
    title: "Manufacturing & engineering",
    caption:
      "Understanding plant-level systems, quality culture, and operations discipline.",
  },
  {
    src: "/industry-visits/visit-4.png",
    alt: "Student group outdoors during a corporate campus industry visit",
    title: "Corporate campus immersion",
    caption:
      "Learning how organisations blend people, processes, and infrastructure at scale.",
  },
  {
    src: "/industry-visits/visit-5.png",
    alt: "Students at a maritime and shipping terminal during an industrial visit",
    title: "Maritime & global trade",
    caption:
      "Linking classroom ideas to shipping, trade flows, and supply-chain realities.",
  },
  {
    src: "/industry-visits/visit-6.png",
    alt: "Students in formal wear with safety helmets during an on-site industry visit",
    title: "On-site safety & shop floor",
    caption:
      "Experiencing protocols, teamwork, and leadership expectations in live environments.",
  },
];

export function IndustryVisits() {
  return (
    <section
      id="visits"
      className="border-b border-brand/10 bg-gradient-to-b from-background via-surface to-background py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
              Industry visits
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-brand sm:text-3xl">
              Beyond the classroom —{" "}
              <span className="text-brand-soft">hands-on industry exposure</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Curated visits connect theory with practice: campuses, plants, ports,
              and institutions where decisions are made, teams collaborate, and
              safety and professionalism matter every day.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visits.map((v, i) => (
            <Reveal key={v.src} delay={0.06 * i}>
              <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand/10 bg-surface shadow-[0_8px_30px_-16px_rgba(10,35,66,0.12)] ring-1 ring-brand/[0.04] transition duration-300 hover:-translate-y-1 hover:border-brand/18 hover:shadow-[0_16px_40px_-18px_rgba(10,35,66,0.18)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-brand/[0.06]">
                  <img
                    src={v.src}
                    alt={v.alt}
                    className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand/35 via-transparent to-transparent opacity-80"
                    aria-hidden
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-accent/90 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-brand shadow-sm sm:left-4 sm:top-4 sm:text-[11px]">
                    Visit
                  </div>
                </div>
                <figcaption className="flex flex-1 flex-col border-t border-brand/10 bg-gradient-to-b from-background/90 to-surface px-4 py-4 sm:px-5 sm:py-4">
                  <span
                    className="mb-2 h-0.5 w-10 rounded-full bg-accent"
                    aria-hidden
                  />
                  <h3 className="text-lg font-bold text-brand">{v.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                    {v.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
