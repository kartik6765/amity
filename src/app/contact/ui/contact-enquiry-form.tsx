"use client";

import { FormEvent, useState } from "react";

const programs = ["GPBA + BBA (3 Years)", "PGPM + MBA (2 Years)"] as const;

export default function ContactEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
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
        setMessage(data.error ?? "Something went wrong. Please try again.");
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
          placeholder="you@example.com"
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

