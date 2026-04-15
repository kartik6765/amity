"use client";

import { FormEvent, useState } from "react";

const programs = [
  "GDBA + BBA (3 Years)",
  "PGPM + MBA (2 Years)",
] as const;

export function LeadBanner() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      mobile: String(fd.get("mobile") ?? ""),
      email: String(fd.get("email") ?? ""),
      program: String(fd.get("program") ?? ""),
      middleName: String(fd.get("middleName") ?? ""),
    };

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(
          data.error ??
            "Something went wrong. Please try again or call our admissions team.",
        );
        return;
      }

      setStatus("success");
      setMessage("Thank you — our admissions team will contact you shortly.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and retry.");
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-brand/20 bg-brand"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat sm:bg-right"
        style={{ backgroundImage: "url(/banner-bg.png)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040c18]/90 via-[#040c18]/55 to-transparent sm:via-[#040c18]/35 lg:via-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_minmax(0,0.95fr)] lg:items-center lg:py-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">
            Admissions 2026–27
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            Shape your future with{" "}
            <span className="text-accent">India’s leading B‑School</span>{" "}
            experience in Pune.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            Pursue{" "}
            <strong className="text-accent">BBA+GDBA</strong> or{" "}
            <strong className="text-accent">MBA+PGPM</strong> with dual
            specialisations, global study abroad options, and strong corporate
            interface — built for real-world business careers.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            
            <span className="animate-shimmer inline-flex items-center rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-brand shadow-md sm:text-sm">
              Up to 100% Scholarship
            </span>
          </div>
        </div>

        <div
          id="apply"
          className="relative rounded-2xl border border-brand/10 bg-surface/95 p-5 shadow-xl shadow-brand/10 ring-1 ring-brand/5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-brand sm:text-xl">
              Admissions 2026-27
              </h2>
              <p className="mt-1 text-sm text-muted">
              Fill in the form and submit to start application
              </p>
            </div>
          </div>

          <form className="mt-5 space-y-4" onSubmit={onSubmit} noValidate>
            <input
              type="text"
              name="middleName"
              tabIndex={-1}
              autoComplete="off"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              aria-hidden="true"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-brand">
                Full name
                <input
                  name="name"
                  required
                  placeholder="Enter Name"
                  className="mt-1 w-full rounded-xl border border-brand/15 bg-background px-3 py-2.5 text-sm text-brand outline-none ring-brand/30 transition focus:ring-2"
                />
              </label>
              <label className="block text-sm font-semibold text-brand">
                Mobile number
                <input
                  name="mobile"
                  required
                  inputMode="tel"
                  placeholder="+91 ..."
                  className="mt-1 w-full rounded-xl border border-brand/15 bg-background px-3 py-2.5 text-sm text-brand outline-none ring-brand/30 transition focus:ring-2"
                />
              </label>
            </div>
            <label className="block text-sm font-semibold text-brand">
              Email ID
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-brand/15 bg-background px-3 py-2.5 text-sm text-brand outline-none ring-brand/30 transition focus:ring-2"
              />
            </label>
            <label className="block text-sm font-semibold text-brand">
              Programme interested in
              <select
                name="program"
                required
                defaultValue=""
                className="mt-1 w-full rounded-xl border border-brand/15 bg-background px-3 py-2.5 text-sm text-brand outline-none ring-brand/30 transition focus:ring-2"
              >
                <option value="" disabled>
                  Select a programme
                </option>
                {programs.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              disabled={status === "loading"}
              className="flex w-full items-center justify-center rounded-full bg-brand px-4 py-3 text-sm font-bold uppercase tracking-wide text-surface shadow-lg shadow-brand/25 transition hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? "Submitting…" : "Submit enquiry"}
            </button>

            {message ? (
              <p
                className={`text-center text-sm ${
                  status === "success" ? "text-emerald-700" : "text-red-700"
                }`}
              >
                {message}
              </p>
            ) : null}

          
          </form>
        </div>
      </div>
    </section>
  );
}
