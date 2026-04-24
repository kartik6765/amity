import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import {
  SITE_ADDRESS_LINES,
  SITE_ADDRESS_MAPS_URL,
  SITE_EMAIL,
  SITE_PHONES,
} from "@/lib/site-contact";
import ContactEnquiryForm from "./ui/contact-enquiry-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Amity Global Business School Pune for GPBA + BBA and PGPM + MBA admissions, scholarships, and counselling.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-brand/[0.08] bg-gradient-to-b from-background via-mist/25 to-surface py-14 sm:py-16">
          <div className="page-container">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
              Contact
            </p>
            <h1 className="mt-3 text-2xl font-bold text-brand sm:text-3xl">
              Amity Global Business School Pune
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              For admissions counselling, scholarship guidance, and programme
              details, reach out using the information below or submit an enquiry
              form for a callback.
            </p>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="grid gap-6">
                <div className="rounded-2xl border border-brand/10 bg-surface p-6 shadow-sm ring-1 ring-brand/[0.04]">
                  <h2 className="text-lg font-bold text-brand">Phone</h2>
                  <div className="mt-4 space-y-3 text-sm text-muted">
                    {SITE_PHONES.map((p) => (
                      <a
                        key={p.tel}
                        className="block font-medium text-brand hover:underline"
                        href={`tel:${p.tel}`}
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-brand/10 bg-surface p-6 shadow-sm ring-1 ring-brand/[0.04]">
                  <h2 className="text-lg font-bold text-brand">Email</h2>
                  <div className="mt-4 space-y-2 text-sm text-muted">
                    <a
                      className="block font-medium text-brand hover:underline"
                      href={`mailto:${SITE_EMAIL}`}
                    >
                      {SITE_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-brand/10 bg-surface p-6 shadow-sm ring-1 ring-brand/[0.04]">
                  <h2 className="text-lg font-bold text-brand">Address</h2>
                  <a href={SITE_ADDRESS_MAPS_URL}>
                  <address className="mt-4 not-italic text-sm leading-relaxed text-muted">
                    {SITE_ADDRESS_LINES.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  </a>
                 
                </div>
              </div>

              <div className="rounded-2xl border border-brand/10 bg-surface p-6 shadow-sm ring-1 ring-brand/[0.04]">
                <h2 className="text-lg font-bold text-brand">Enquiry form</h2>
                <p className="mt-2 text-sm text-muted">
                Submit the enquiry form to request a callback

                </p>
                <div className="mt-5">
                  <ContactEnquiryForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

