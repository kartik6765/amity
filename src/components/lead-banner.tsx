"use client";

import { FormEvent, useRef, useState } from "react";
import { FormRecaptcha, type FormRecaptchaRef } from "@/components/form-recaptcha";
import { RECAPTCHA_ENABLED } from "@/lib/captcha";
import { isEnquiryConfigured, submitEnquiry } from "@/lib/submit-enquiry";

const programs = [
  "GPBA + BBA (3 Years)",
  "PGPM + MBA (2 Years)",
] as const;

export function LeadBanner() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<FormRecaptchaRef>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    if (RECAPTCHA_ENABLED && !captchaToken) {
      setStatus("error");
      setMessage("Please tick “I’m not a robot” above.");
      return;
    }

    setStatus("loading");
    setMessage("");

    if (!isEnquiryConfigured()) {
      setStatus("error");
      setMessage(
        "Enquiry is not configured. Set EmailJS env vars (see .env.local) or NEXT_PUBLIC_LEAD_SUBMIT_URL.",
      );
      return;
    }

    try {
      await submitEnquiry(
        {
          name: String(fd.get("name") ?? ""),
          mobile: String(fd.get("mobile") ?? ""),
          email: String(fd.get("email") ?? ""),
          program: String(fd.get("program") ?? ""),
          middleName: String(fd.get("middleName") ?? ""),
          recaptchaToken: RECAPTCHA_ENABLED ? (captchaToken ?? "") : "",
        },
        "home",
      );

      setStatus("success");
      setMessage("Thank you — our admissions team will contact you shortly.");
      form.reset();
      captchaRef.current?.reset();
    } catch (e) {
      setStatus("error");
      setMessage(
        e instanceof Error && e.message === "NOT_CONFIGURED"
          ? "Enquiry is not configured. Set EmailJS or lead URL in environment."
          : e instanceof Error && e.message
            ? e.message
            : "Network error. Please try again or call our admissions team.",
      );
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-brand/15 bg-brand"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat sm:bg-right"
        style={{ backgroundImage: "url(/banner-bg.png)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand/80 via-brand/45 to-transparent sm:via-brand/30 lg:via-transparent"
        aria-hidden
      />

      <div className="page-container relative z-10 grid gap-6 py-8 sm:gap-7 sm:py-10 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-center lg:gap-8 lg:py-12 xl:grid-cols-[1fr_minmax(0,25rem)]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-sm">
            Build Your Legacy At
          </p>
          <h1 className="mt-2 text-balance text-3xl font-bold leading-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.8rem] lg:leading-[1.12]">
          India’s Top-10
          Ranked B-School
          </h1>
          <p className="mt-3 max-w-xl text-base leading-snug text-white/90 sm:text-lg sm:leading-relaxed">
            Pursue{" "}
            <strong className="text-accent">GPBA + BBA</strong> or{" "}
            <strong className="text-accent">PGPM + MBA</strong> with dual
            specialisations, global study abroad options, and strong corporate
            interface.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="animate-shimmer inline-flex max-w-full items-center rounded-full px-3 py-2 text-center text-[11px] font-extrabold uppercase leading-snug tracking-wide text-brand shadow-md sm:px-4 sm:text-sm">
              Up to 100% Scholarship
            </span>
          </div>
        </div>

        <div
          id="apply"
          className="relative mx-auto w-full max-w-[22.5rem] sm:max-w-[23rem] lg:mx-0 lg:max-w-[min(100%,23.5rem)] lg:justify-self-end"
        >
          <div
            className="relative overflow-x-clip overflow-y-visible rounded-[1.65rem] border border-white/25 bg-gradient-to-b from-white/98 via-surface to-mist/35 p-px shadow-[0_28px_80px_-32px_rgba(0,0,0,0.45)] ring-1 ring-white/20 backdrop-blur-xl sm:rounded-[1.75rem]"
          >
          <div className="relative rounded-[1.6rem] bg-surface/95 px-4 pb-4 pt-4 sm:rounded-[1.7rem] sm:px-5 sm:pb-5 sm:pt-5">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-90"
              aria-hidden
            />

            <div className="relative flex flex-wrap items-start justify-between gap-2 border-b border-brand/[0.07] pb-3">
              <div>
                {/* <span className="inline-flex items-center rounded-full bg-brand/[0.06] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand/80">
                  Enquiry
                </span> */}
                <h2 className="mt-1.5 text-lg font-bold tracking-tight text-brand sm:text-xl">
                  Admissions 2026–27
                </h2>
                <p className="mt-1 max-w-sm text-[13px] leading-snug text-muted sm:text-sm">
                Fill in the form and submit to start application.
                </p>
              </div>
            </div>

            <form className="relative mt-3 space-y-2.5" onSubmit={onSubmit} noValidate>
              <input
                type="text"
                name="middleName"
                tabIndex={-1}
                autoComplete="off"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-2">
                <label className="block">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                    Full name
                  </span>
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Enter Name"
                    className="input-base mt-1"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                    Mobile number
                  </span>
                  <input
                    name="mobile"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="10-digit mobile"
                    className="input-base mt-1"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                  Email
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@email.com"
                  className="input-base mt-1"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
                  Programme
                </span>
                <div className="relative mt-1">
                  <select
                    name="program"
                    required
                    defaultValue=""
                    className="input-base appearance-none pr-10"
                  >
                    <option value="" disabled>
                      Select programme
                    </option>
                    {programs.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <span
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-brand/40"
                    aria-hidden
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden
                    >
                      <path
                        d="M6 8l4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </label>

            
                <FormRecaptcha
                  ref={captchaRef}
                  onToken={setCaptchaToken}
                  size="normal"
                />
             

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <span
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                      aria-hidden
                    />
                    Submitting…
                  </>
                ) : (
                  "Submit enquiry"
                )}
              </button>

              {message ? (
                <p
                  role="status"
                  className={`rounded-lg px-2.5 py-2 text-center text-[13px] font-medium leading-snug sm:text-sm ${
                    status === "success"
                      ? "border border-emerald-200/80 bg-emerald-50/90 text-emerald-900"
                      : "border border-red-200/90 bg-red-50/95 text-red-900"
                  }`}
                >
                  {message}
                </p>
              ) : null}
            </form>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
