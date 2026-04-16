import { Reveal } from "./reveal";

const recruiterLogos = Array.from({ length: 18 }, (_, i) => ({
  src: `/recruiters/logo-${i + 1}.png`,
  alt: `Recruiter and placement partner logo ${i + 1}`,
}));

const rowOne = recruiterLogos.slice(0, 9);
const rowTwo = recruiterLogos.slice(9, 18);

function LogoTile({ logo }: { logo: (typeof recruiterLogos)[number] }) {
  return (
    <div className="flex h-[4.75rem] w-[10.5rem] shrink-0 items-center justify-center rounded-2xl border border-brand/10 bg-background px-4 shadow-sm sm:h-[5.25rem] sm:w-[11.5rem]">
      <img
        src={logo.src}
        alt={logo.alt}
        className="max-h-12 w-full max-w-[9rem] object-contain sm:max-h-[3.25rem]"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function MarqueeRow({
  items,
  reverse,
}: {
  items: typeof recruiterLogos;
  reverse?: boolean;
}) {
  const sequence = [...items, ...items];
  return (
    <div className="overflow-hidden py-2.5 sm:py-3">
      <div
        className={`recruiter-marquee-track flex items-center gap-6 sm:gap-8 md:gap-10 ${reverse ? "recruiter-marquee-track--rev" : ""}`}
      >
        {sequence.map((logo, i) => (
          <LogoTile key={`${logo.src}-${i}`} logo={logo} />
        ))}
      </div>
    </div>
  );
}

export function Recruiters() {
  return (
    <section
      id="recruiters"
      className="border-b border-brand/[0.08] bg-gradient-to-b from-background via-mist/35 to-mist/60 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-left text-2xl font-bold text-brand sm:text-3xl">
            Top recruiters
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-8 overflow-hidden sm:mt-10">
            <div className="hidden [@media(prefers-reduced-motion:reduce)]:block">
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {recruiterLogos.map((logo) => (
                  <LogoTile key={logo.src} logo={logo} />
                ))}
              </div>
            </div>

            <div className="space-y-1 [@media(prefers-reduced-motion:reduce)]:hidden">
              <MarqueeRow items={rowOne} />
              <MarqueeRow items={rowTwo} reverse />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
