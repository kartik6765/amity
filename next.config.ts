import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Hides the floating Next.js dev tools control (`#devtools-indicator`) in development */
  devIndicators: false,
  /** Static HTML in `out/` for cPanel / any static host — see `src/lib/lead-endpoint.ts` */
  output: "export",
  /**
   * Export `out/scholarship/index.html` (not only `scholarship.html` + empty `scholarship/`).
   * Without this, Apache often maps /scholarship to the folder, finds no index → 403 Forbidden.
   */
  trailingSlash: true,
};

export default nextConfig;
