import emailjs from "@emailjs/browser";
import {
  EMAILJS_CONFIGURED,
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
} from "./emailjs-config";
import { LEAD_SUBMIT_URL } from "./lead-endpoint";

export type EnquiryFields = {
  name: string;
  mobile: string;
  email: string;
  program: string;
  /** Honeypot (bots) */
  middleName?: string;
  /** reCAPTCHA response, if you verify server-side later */
  recaptchaToken?: string;
};

/**
 * Add these in your EmailJS template (Contact Us) as `{{name}}`, `{{email}}`, etc.
 * Or use a single `{{message}}` which contains the full text.
 */
const templateParams = (p: EnquiryFields, formSource: "home" | "contact") => ({
  name: p.name,
  email: p.email,
  phone: p.mobile,
  program: p.program,
  form_source: formSource === "home" ? "Home — Lead form" : "Contact page",
  message: [
    `Name: ${p.name}`,
    `Phone: ${p.mobile}`,
    `Email: ${p.email}`,
    `Programme: ${p.program}`,
    `Source: ${formSource === "home" ? "Home Page Amity Pune" : "Contact Page Amity Pune"}`,
  ].join("\n"),
  reply_to: p.email,
  to_name: "Admissions",
});

/**
 * Tries EmailJS first (if env is set), otherwise JSON POST to `NEXT_PUBLIC_LEAD_SUBMIT_URL`.
 * At least one must be configured.
 */
export async function submitEnquiry(
  p: EnquiryFields,
  formSource: "home" | "contact",
): Promise<void> {
  if (EMAILJS_CONFIGURED) {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams(p, formSource),
      { publicKey: EMAILJS_PUBLIC_KEY },
    );
    return;
  }

  if (LEAD_SUBMIT_URL) {
    const res = await fetch(LEAD_SUBMIT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...p, recaptchaToken: p.recaptchaToken ?? "" }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      throw new Error(data.error ?? "Request failed");
    }
    return;
  }

  throw new Error("NOT_CONFIGURED");
}

export function isEnquiryConfigured(): boolean {
  return EMAILJS_CONFIGURED || Boolean(LEAD_SUBMIT_URL);
}
