import type { Metadata } from "next";
import HeroSection from "./(homepage)/HeroSection";
import About from "./(homepage)/About";
import Choose from "./(homepage)/Choose";
import HomeForm from "./(homepage)/HomeForm";

import ServiceRevamp from "./(homepage)/serviceRevamp";
import Blogs from "./(homepage)/Blogs";
import Sector from "./(homepage)/Sector";

export const metadata: Metadata = {
  title: "HR, Business Support & Staffing Solutions in Dubai, UAE | Dimondra",
  description:
    "Dimondra offers HR outsourcing, staffing, PRO services, Employer of Record, IT, call center and business support across the UAE, Saudi Arabia, India and Egypt. Book a free consultation.",
  openGraph: {
    title: "HR, Business Support & Staffing Solutions in Dubai, UAE | Dimondra",
    description:
      "HR outsourcing, staffing, PRO, EOR, IT and business support across the UAE, Saudi Arabia, India and Egypt.",
    type: "website",
  },
};
export default function Home() {
  return (
    <main>
      <HeroSection />
      <About />
      <ServiceRevamp />
      <Choose />
      <Sector />
      <Blogs />
      <HomeForm />
    </main>
  );
}
