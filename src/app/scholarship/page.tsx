import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Scholarship",
  description:
    "Amity Global Business School merit-based scholarship criteria for undergraduate and postgraduate programmes — eligibility, boards, and important dates.",
};

const tableHeaderClass =
  "border border-brand/15 bg-[#f6bb18] px-3 py-2.5 text-center text-sm font-bold text-brand sm:px-4 sm:py-3";

const tableCellClass =
  "border border-brand/10 px-3 py-2.5 text-left text-sm leading-relaxed text-foreground sm:px-4 sm:py-3 align-top";

const tableSubHeadClass =
  "border border-brand/10 bg-mist/50 px-3 py-2.5 text-left text-xs font-bold text-brand sm:px-4 sm:text-sm";

export default function ScholarshipPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section
          className="relative border-b border-brand/15 overflow-hidden"
          style={{
            background:
              "linear-gradient(120deg, color-mix(in srgb, var(--brand-blue) 95%, #000) 0%, #0a2342 40%, #143a5c 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--brand-yellow-bright) 35%, transparent) 0%, transparent 50%), radial-gradient(circle at 80% 80%, #fff1 0%, transparent 45%)",
            }}
            aria-hidden
          />
          <div className="page-container relative py-10 sm:py-14">
            <nav
              className="text-sm text-surface/85"
              aria-label="Breadcrumb"
            >
              <Link
                href="/"
                className="transition hover:text-surface hover:underline"
              >
                Home
              </Link>
              <span className="px-1.5 text-surface/50">/</span>
              <span className="font-medium text-surface">Scholarship</span>
            </nav>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-surface sm:text-4xl md:text-5xl">
              Scholarship
            </h1>
           
          </div>
        </section>

        <section className="bg-canvas py-12 sm:py-16">
          <div className="page-container max-w-3xl">
            <h2 className="text-2xl font-bold text-brand sm:text-3xl text-center">
              Amity scholarship
            </h2>
           
            <div className="mt-12  border-brand/10 ">
              <h3 className="text-lg font-bold text-brand sm:text-xl">
                Undergraduate programme
              </h3>
              <p className="mt-1 text-sm text-muted">
                Merit based scholarships — UG (2026 approved)
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[36rem] border-collapse text-sm">
                  <thead>
                    <tr>
                      <th
                        className={tableHeaderClass}
                        colSpan={3}
                      >
                        <span>Merit based scholarships — UG</span>
                      </th>
                    </tr>
                    <tr>
                      <th
                        className={tableSubHeadClass}
                        scope="col"
                      >
                        Scholarship percentage
                      </th>
                      <th
                        className={tableSubHeadClass}
                        scope="col"
                      >
                        2026 approved — AGBS (CBSE / ISC boards)
                      </th>
                      <th
                        className={tableSubHeadClass}
                        scope="col"
                      >
                        2026 approved — AGBS (state boards)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={tableCellClass}>
                        <strong>100%</strong>
                      </td>
                      <td className={tableCellClass}>
                        93% aggregate and above in class 12
                        <sup>th</sup>. Only for CBSE and ISC board (year of
                        passing 2026 / 2025).
                      </td>
                      <td className={tableCellClass}>
                        93% aggregate and above in class 12
                        <sup>th</sup> (year of passing 2026 / 2025).
                      </td>
                    </tr>
                    <tr className="bg-mist/20">
                      <td className={tableCellClass}>
                        <strong>50%</strong>
                      </td>
                      <td className={tableCellClass}>
                        88% – 92.99% in class 12
                        <sup>th</sup> (year of passing 2026 / 2025).
                      </td>
                      <td className={tableCellClass} aria-label="Not applicable">
                        <span className="text-muted">—</span>
                      </td>
                    </tr>
                    <tr>
                      <td className={tableCellClass}>
                        <strong>50%</strong>
                      </td>
                      <td className={tableCellClass} aria-label="Not applicable">
                        <span className="text-muted">—</span>
                      </td>
                      <td className={tableCellClass}>
                        90% – 92.99% in class 12
                        <sup>th</sup> (year of passing 2026 / 2025).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-12 border-t border-brand/10 pt-12">
              <h3 className="text-lg font-bold text-brand sm:text-xl">
                Post graduate programme
              </h3>
              <p className="mt-1 text-sm text-muted">
                Merit based scholarships — PG (2026 approved)
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[40rem] border-collapse text-sm">
                  <thead>
                    <tr>
                      <th className={tableHeaderClass} colSpan={3}>
                        <span>Merit based scholarships — PG</span>
                      </th>
                    </tr>
                    <tr>
                      <th
                        className={tableSubHeadClass}
                        scope="col"
                      >
                        Scholarship percentage
                      </th>
                      <th
                        className={tableSubHeadClass}
                        scope="col"
                      >
                        2026 approved — AGBS (CBSE / ISC boards)
                      </th>
                      <th
                        className={tableSubHeadClass}
                        scope="col"
                      >
                        2026 approved — AGBS (recognised state boards)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={tableCellClass}>
                        <strong>100%</strong>
                      </td>
                      <td className={tableCellClass}>
                        93% aggregate* and above in class 12
                        <sup>th</sup> (class 12
                        <sup>th</sup> should be either CBSE or ISC board) and 80%
                        in graduation (year of passing 2026 / 2025).
                      </td>
                      <td className={tableCellClass}>
                        93% aggregate* and above in class 12
                        <sup>th</sup> and 80% in graduation (year of passing
                        2026 / 2025).
                      </td>
                    </tr>
                    <tr className="bg-mist/20">
                      <td className={tableCellClass}>
                        <strong>50%</strong>
                      </td>
                      <td className={tableCellClass}>
                        88% aggregate* and above in class 12
                        <sup>th</sup> (class 12
                        <sup>th</sup> should be either CBSE or ISC board) and
                        75% in graduation (year of passing 2026 / 2025).
                      </td>
                      <td className={tableCellClass}>
                        88% aggregate* and above in class 12
                        <sup>th</sup> and 75% in graduation (year of passing
                        2026 / 2025).
                      </td>
                    </tr>
                    <tr>
                      <td className={tableCellClass}>
                        <strong>25%</strong>
                      </td>
                      <td className={`${tableCellClass} sm:text-center`} colSpan={2}>
                        CAT — 75 percentile and above / MAT score — 500 and
                        above / GMAT score — 500 and above
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-10 space-y-3 border-t border-brand/10 pt-10 text-sm sm:text-base">
              <p className="font-bold text-brand">
                Please note: to avail scholarship benefit, the candidate must
                fill the application on or before 30
                <sup>th</sup> June, 2026.
              </p>
              <p className="leading-relaxed text-muted">
                ** For students who are given scholarship on the basis of MAT /
                CAT score, they are not eligible for continuation of scholarship.
              </p>
              <p className="leading-relaxed text-muted">
                * There should be no year gap between class XII and graduation.
              </p>
              <p className="text-muted">
                For any further clarifications, please feel free to revert.
              </p>
            </div>

            
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
