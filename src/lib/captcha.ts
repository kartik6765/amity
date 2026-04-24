/**
 * Google reCAPTCHA v2 — site key (public). Register at
 * https://www.google.com/recaptcha/admin → reCAPTCHA type: v2 “I’m not a robot”
 *
 * `.env.local`: `NEXT_PUBLIC_RECAPTCHA_SITE_KEY=...`
 *
 * Your `NEXT_PUBLIC_LEAD_SUBMIT_URL` handler should POST to Google:
 * `https://www.google.com/recaptcha/api/siteverify` with `secret` + `response`
 * (the `recaptchaToken` from the form body).
 */
export const RECAPTCHA_SITE_KEY =
  typeof process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY === "string"
    ? process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY.trim()
    : "";

export const RECAPTCHA_ENABLED = RECAPTCHA_SITE_KEY.length > 0;
