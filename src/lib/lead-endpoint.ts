/**
 * Optional fallback when EmailJS is not configured (see `src/lib/submit-enquiry.ts`).
 * POST JSON: `{ name, mobile, email, program, middleName?, recaptchaToken? }` →
 * `{ ok: true }` | `{ ok: false, error?: string }`. Verify reCAPTCHA on the server
 * if you use `recaptchaToken`.
 */
export const LEAD_SUBMIT_URL =
  typeof process.env.NEXT_PUBLIC_LEAD_SUBMIT_URL === "string"
    ? process.env.NEXT_PUBLIC_LEAD_SUBMIT_URL.trim()
    : "";
