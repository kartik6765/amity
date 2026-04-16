"use client";

import { useEffect, useMemo, useState } from "react";
import { Reveal } from "./reveal";

const items = [
  {
    quote:
      "I truly experienced significant growth at Amity Pune. The faculty believed in my potential, and my peers and I created lasting memories through events and learning together.",
    name: "Gargie Dsouza",
    role: "Faculty of Management Studies (FMS) — Delhi",
    image: "/testimonials/gargie.png",
  },
  {
    quote:
      "I am incredibly grateful for my experience at Amity Pune, where my MBA shaped my career. I owe a lot to the campus placement ecosystem and the mentoring along the way.",
    name: "Monica Sahu",
    role: "Quadrant Knowledge Solutions",
    image: "/testimonials/monica.png",
  },
  {
    quote:
      "I attribute much of my success to the strong foundation from my undergraduate years at Amity Pune. The curriculum and faculty prepared me to face challenges at IIM.",
    name: "Vishakha Jitendra Jain",
    role: "Indian Institute of Management (IIM) Kashipur",
    image: "/testimonials/vishakha.png",
  },
  {
    quote:
      "My time at Amity was truly about evolution, and I’m grateful for the support and learning environment that helped shape my journey.",
    name: "Cynthia Yohan Sadaphule",
    role: "National Health Service, UK",
    image: "/testimonials/cynthia.png",
  },
] as const;

type Slide = (typeof items)[number];

export function Testimonials() {
  const slides = useMemo(() => items, []);
  const [index, setIndex] = useState(0); // start index of the visible window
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
    // Keep index valid when perView changes
    const maxIndex = Math.max(0, slides.length - perView);
    setIndex((i) => Math.min(i, maxIndex));
  }, [perView, slides.length]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const maxIndex = Math.max(0, slides.length - perView);
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 5500);
    return () => window.clearInterval(id);
  }, [slides.length, perView]);

  function prev() {
    const maxIndex = Math.max(0, slides.length - perView);
    setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  }

  function next() {
    const maxIndex = Math.max(0, slides.length - perView);
    setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  }

  const maxIndex = Math.max(0, slides.length - perView);
  const dots = Array.from({ length: maxIndex + 1 }, (_, i) => i);

  return (
    <section
      id="testimonials"
      className="border-b border-brand/[0.08] bg-gradient-to-b from-mist/50 via-surface to-background py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Student testimonials
          </p>
          <h2 className="mt-3 text-2xl font-bold text-brand sm:text-3xl">
            Voices from Amitians — outcomes shaped by mentorship and rigour
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-brand/10 bg-surface shadow-sm ring-1 ring-brand/[0.04]">
            <div className="flex items-center justify-between gap-3 border-b border-brand/10 px-4 py-3 sm:px-6">
              <p className="text-sm font-bold text-brand sm:text-base">
                Testimonials
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand/15 bg-background text-brand transition hover:border-brand/30"
                  aria-label="Previous testimonial"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand/15 bg-background text-brand transition hover:border-brand/30"
                  aria-label="Next testimonial"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{
                    transform: `translateX(-${index * (100 / perView)}%)`,
                  }}
                >
                  {slides.map((t) => (
                    <div
                      key={t.name}
                      className="shrink-0 px-2"
                      style={{ width: `${100 / perView}%` }}
                    >
                      <figure className="h-full rounded-2xl border border-brand/10 bg-gradient-to-b from-background to-surface p-5 shadow-sm sm:p-6">
                        <div className="mb-4 flex items-center gap-3">
                          <img
                            src={t.image}
                            alt={t.name}
                            className="h-11 w-11 rounded-xl object-cover ring-1 ring-brand/10"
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
                        <blockquote className="text-sm leading-relaxed text-muted">
                          “{t.quote}”
                        </blockquote>
                      </figure>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                {dots.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setIndex(d)}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      d === index
                        ? "bg-accent shadow-[0_0_0_4px_rgba(244,196,48,0.25)]"
                        : "bg-brand/15 hover:bg-brand/25"
                    }`}
                    aria-label={`Go to testimonial set ${d + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
