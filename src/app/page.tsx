import { AboutAmity } from "@/components/about-amity";
import { Events } from "@/components/events";
import { IndustryVisits } from "@/components/industry-visits";
import { LeadBanner } from "@/components/lead-banner";
import { Navbar } from "@/components/navbar";
import { Programmes } from "@/components/programmes";
import { Recruiters } from "@/components/recruiters";
import { Scholarship } from "@/components/scholarship";
import { SiteFooter } from "@/components/site-footer";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative flex-1">
        <LeadBanner />
        <AboutAmity />
        <Programmes />
        <Scholarship />
        <Recruiters />
        {/* <IndustryVisits /> */}
        <Testimonials />
        {/* <Events /> */}
      </main>
      <SiteFooter />
    </>
  );
}
