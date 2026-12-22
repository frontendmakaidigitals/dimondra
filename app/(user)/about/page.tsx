import { pageMetadata } from "@/config/metadata";
import type { Metadata } from "next";
import React from "react";
import HeroSection from "./(sections)/HeroSection";
import Choose from "./(sections)/Choose";
import Stats from "./(sections)/Stats";
import MissionVision from "./(sections)/MissionVision";
import ApproachAndValues from "./(sections)/ApproachAndValues";
import GlobalAndProblems from "./(sections)/GlobalAndProblems";
import CompanyDetails from "./(sections)/CompanyDetails";
import HomeForm from "../(homepage)/HomeForm";
export const metadata: Metadata = pageMetadata({
  title: "About Dimondra | HR & Business Support Partner in the UAE",
  description:
    "Learn about Dimondra: an HR and business support partner helping companies hire, manage and grow teams across the UAE, Saudi Arabia, India and Egypt.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <HeroSection />
      <Choose />
      <MissionVision />
      <Stats />
      <ApproachAndValues />
      <GlobalAndProblems />
      <CompanyDetails />
      <HomeForm />
    </>
  );
}
