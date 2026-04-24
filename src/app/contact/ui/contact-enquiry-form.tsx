"use client";

import { FormEvent, useRef, useState } from "react";
import { FormRecaptcha, type FormRecaptchaRef } from "@/components/form-recaptcha";
import { RECAPTCHA_ENABLED } from "@/lib/captcha";
import { isEnquiryConfigured, submitEnquiry } from "@/lib/submit-enquiry";

const programs = ["GPBA + BBA (3 Years)", "PGPM + MBA (2 Years)"] as const;

export default function ContactEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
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
        "Enquiry is not configured. Set EmailJS env vars or NEXT_PUBLIC_LEAD_SUBMIT_URL.",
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
        "contact",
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
            : "Network error. Please try again.",
      );
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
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
            className="input-base mt-1"
          />
        </label>
        <label className="block text-sm font-semibold text-brand">
          Mobile number
          <input
            name="mobile"
            required
            inputMode="tel"
            placeholder="+91 ..."
            className="input-base mt-1"
          />
        </label>
      </div>

      <label className="block text-sm font-semibold text-brand">
        Email ID
        <input
          name="email"
          type="email"
          required
          placeholder="name@email.com"
          className="input-base mt-1"
        />
      </label>

      <label className="block text-sm font-semibold text-brand">
        Programme interested in
        <select name="program" required defaultValue="" className="input-base mt-1">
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

      <div className="w-full border-brand/10 py-2.5 pl-2 pr-2 sm:py-3 sm:pl-3 sm:pr-3">
     
        <FormRecaptcha
          ref={captchaRef}
          onToken={setCaptchaToken}
          size="normal"
          align="left"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary flex w-full items-center justify-center px-4 py-3 text-sm"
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
  );
}

