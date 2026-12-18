import { pageMetadata } from "@/config/metadata";
import type { Metadata } from "next";
import HeroSection from "./(homepage)/HeroSection";
import About from "./(homepage)/About";
import BusinessSetup from "./(homepage)/BusinessSetup";
import Choose from "./(homepage)/Choose";
import HomeForm from "./(homepage)/HomeForm";

import ServiceRevamp from "./(homepage)/serviceRevamp";
import Blogs from "./(homepage)/Blogs";
import Sector from "./(homepage)/Sector";

export const metadata: Metadata = pageMetadata({
  title: "HR, Staffing & Business Support in Dubai, UAE | Dimondra",
  description:
    "Dimondra offers HR outsourcing, staffing, PRO services, Employer of Record, IT and business support across the UAE, Saudi Arabia, India and Egypt.",
  path: "/",
});
export default function Home() {
  return (
    <main>
      <HeroSection />
      <About />
      <BusinessSetup />
      <ServiceRevamp />
      <Choose />
      <Sector />
      <Blogs />
      <HomeForm />
    </main>
  );
}
