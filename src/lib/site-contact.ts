/** Public contact — Amity Global Business School Pune */
export const SITE_EMAIL = "info@pun.amity.edu";

export const SITE_PHONES = [
  { display: "+91 72190 00919", tel: "+917219000919" },
  { display: "+91 9096495066", tel: "+919096495066" },
] as const;

/** Campus address (footer, contact page) */
export const SITE_ADDRESS_LINES = [
  "Amity Global Business School",
  "25– Pride Silicon Plaza, Ground Floor 106/A, Senapati Bapat Road",
  "Near Chatushringi Temple, Shivajinagar",
  "Pune – 411 016, Maharashtra",
] as const;

const mapsQuery = encodeURIComponent(
  "Amity Global Business School, Pride Silicon Plaza, Senapati Bapat Road, Shivajinagar, Pune 411016",
);
export const SITE_ADDRESS_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
