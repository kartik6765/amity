import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import ContactEnquiryForm from "./ui/contact-enquiry-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Amity Global Business School Pune for admissions enquiries, programmes, scholarships, and counselling.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-brand/[0.08] bg-gradient-to-b from-background via-mist/25 to-surface py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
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
                  <div className="mt-4 space-y-2 text-sm text-muted">
                    <a className="block hover:text-brand" href="tel:+919205316560">
                      +91 92053 16560
                    </a>
                    <a className="block hover:text-brand" href="tel:+917219000919">
                      +91 72190 00919
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-brand/10 bg-surface p-6 shadow-sm ring-1 ring-brand/[0.04]">
                  <h2 className="text-lg font-bold text-brand">Email</h2>
                  <div className="mt-4 space-y-2 text-sm text-muted">
                    <a
                      className="block hover:text-brand"
                      href="mailto:info@pun.amity.edu"
                    >
                      info@pun.amity.edu
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-brand/10 bg-surface p-6 shadow-sm ring-1 ring-brand/[0.04]">
                  <h2 className="text-lg font-bold text-brand">Online</h2>
                  <div className="mt-4 space-y-2 text-sm text-muted">
                    <a
                      className="block hover:text-brand"
                      href="https://pune.agbs.in/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      pune.agbs.in
                    </a>
                    <a
                      className="block hover:text-brand"
                      href="https://agbs.in/lp/Pune/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      agbs.in/lp/Pune
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-brand/10 bg-surface p-6 shadow-sm ring-1 ring-brand/[0.04]">
                <h2 className="text-lg font-bold text-brand">Enquiry form</h2>
                <p className="mt-2 text-sm text-muted">
                  Submit your details and our team will contact you shortly.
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

