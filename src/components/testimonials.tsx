"use client";

import { useEffect, useMemo, useState } from "react";
import { Reveal } from "./reveal";

const items = [
  {
    quote:
      "It's been a truly rewarding journey completing my MBA at AGBS Pune. Despite coming from a non-finance background, I got placed in a core finance company thanks to the constant support from the faculty and the excellent efforts of our placement coordinator. The college provided me with the right opportunities, guidance, and confidence to pursue my goals. I'm truly grateful for this transformative journey.",
    name: "Devendra Khutwad",
    role: "MBA Batch 2024–26",
    image: "/testimonials/devendra-khutwad.png",
  },
  {
    quote:
      "Specializing in Finance, I experienced a curriculum that blended theory with real-world exposure. Hands-on projects, dynamic teaching methods, and certification courses like Financial Modelling and Investment Analysis sharpened my skills and industry readiness. Amity's collaborative culture and modern infrastructure kept me motivated throughout. Today, at Hyster-Yale, I confidently apply the core strategies and analytical thinking developed during my MBA. Grateful to Amity for turning ambition into achievement.",
    name: "Poornima Vyas",
    role: "MBA Batch 2024–26",
    image: "/testimonials/biaas-das.png",
  },
  {
    quote:
      "My experience at Amity Global Business School Pune has been one of my best decisions that I have taken. Institute is open to various cultural programmes, inter college fests, sports events, various forums, club and much more. Which gives me a great exposure to outside world. The best part of Amity is that they focus a lot on practical knowledge compared to theoretical knowledge. This helps us develop and improve our managerial skills as well our personality. It offers various management courses and has highly knowledgeable and experienced teaching faculty who are always there to guide and help whenever needed.",
    name: "Pratiksha Shankar",
    role: "BBA Batch 2023–26",
    image: "/testimonials/pratiksha-shankar.png",
  },
  {
    quote:
      "I feel truly privileged to be an Amitian. It's been only 1 Year but it already feels like home. The faculty members and staff are very homely and helpful. There are lot of cultural events, sports events, forums, and various other activities which enhance my social skills apart from gaining theoretical knowledge. It's a great way of learning managerial skills and leadership skills being on the field.",
    name: "Biaas Das",
    role: "BBA Batch 2023–26",
    image: "/testimonials/poornima-vyas.png",
  },
] as const;

export function Testimonials() {
  const slides = useMemo(() => [...items], []);
  const n = slides.length;
  const [windowStart, setWindowStart] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      setPerView(w < 640 ? 1 : w < 1024 ? 2 : 3);
    };
    compute();
    window.addEventListener("resize", compute, { passive: true });
    return () => window.removeEventListener("resize", compute);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setWindowStart((s) => (s + 1) % n);
    }, 4500);
    return () => window.clearInterval(id);
  }, [n]);

  function prev() {
    setWindowStart((s) => (s - 1 + n) % n);
  }

  function next() {
    setWindowStart((s) => (s + 1) % n);
  }

  const dots = Array.from({ length: n }, (_, i) => i);

  return (
    <section
      id="testimonials"
      className="border-b border-brand/[0.08] bg-gradient-to-b from-mist/50 via-surface to-background py-14 sm:py-16"
    >
      <div className="page-container">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Amity Global Business School, Pune
          </p>
          <h2 className="mt-3 text-2xl font-bold text-brand sm:text-3xl">
            Student <span className="font-extrabold">Success Stories</span>
          </h2>
        </Reveal>

        <Reveal delay={0.09}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-brand/10 bg-surface shadow-sm ring-1 ring-brand/[0.04]">
            <div className="flex items-center justify-between gap-3 border-b border-brand/10 px-4 py-3 sm:px-6">
              <p className="text-sm font-bold text-brand sm:text-base">
                Testimonials
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="inline-flex h-11 min-h-11 w-11 min-w-11 items-center justify-center rounded-full border border-brand/15 bg-background text-lg leading-none text-brand transition hover:border-brand/30"
                  aria-label="Previous testimonial"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex h-11 min-h-11 w-11 min-w-11 items-center justify-center rounded-full border border-brand/15 bg-background text-lg leading-none text-brand transition hover:border-brand/30"
                  aria-label="Next testimonial"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <div className="overflow-hidden">
                <div key={windowStart} className="flex">
                  {Array.from({ length: perView }, (_, k) => {
                    const t = slides[(windowStart + k) % n]!;
                    return (
                      <div
                        key={`${windowStart}-${k}-${t.name}`}
                        className="shrink-0 px-2"
                        style={{ width: `${100 / perView}%` }}
                      >
                        <figure className="flex h-full min-h-0 flex-col rounded-2xl border border-brand/10 bg-gradient-to-b from-background to-surface p-5 shadow-sm sm:p-6">
                          <div className="mb-4 flex shrink-0 items-center gap-3">
                            <img
                              src={t.image}
                              alt={t.name}
                              className="h-14 w-14 shrink-0 rounded-full object-cover object-top ring-2 ring-brand/10"
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold text-brand">
                                {t.name}
                              </p>
                              <p className="truncate text-xs text-muted">
                                {t.role}
                              </p>
                            </div>
                          </div>
                          <blockquote className="min-h-0 flex-1 text-sm leading-relaxed text-muted">
                            “{t.quote}”
                          </blockquote>
                        </figure>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                {dots.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setWindowStart(d)}
                    className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full p-1 transition"
                    aria-label={`Show testimonial window ${d + 1} of ${n}`}
                  >
                    <span
                      className={`block h-2.5 w-2.5 rounded-full transition ${
                        d === windowStart
                          ? "bg-accent shadow-[0_0_0_4px_rgba(244,196,48,0.25)]"
                          : "bg-brand/15 hover:bg-brand/25"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
