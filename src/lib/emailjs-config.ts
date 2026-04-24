/**
 * EmailJS (https://www.emailjs.com/) — public IDs only; **Public Key** from
 * Account → General → Public Key (not the private one).
 */
export const EMAILJS_SERVICE_ID =
  typeof process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID === "string"
    ? process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID.trim()
    : "";

export const EMAILJS_TEMPLATE_ID =
  typeof process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID === "string"
    ? process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID.trim()
    : "";

export const EMAILJS_PUBLIC_KEY =
  typeof process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY === "string"
    ? process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.trim()
    : "";

export const EMAILJS_CONFIGURED = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY,
);
