import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
import React from "react";
import ParallaxHero from "../../../client/parallax-hero";
import HrciFaqAccordion from "./faq-accordion";
import SideBar from "../(sideBar)/sideBar";
import HomeForm from "../../../../(homepage)/HomeForm";
import BgLayer from "../../../../app_chunks/BgLayer";
const Page = () => {
  return (
    <main>
      <ParallaxHero
        alt="HRCI HR certification preparation with Dimondra in Dubai"
        src="/faq.webp"
        className="relative h-[80vh] overflow-hidden"
        imgClassName="w-full h-full object-cover object-top absolute inset-0 z-0"
      >
        <BgLayer />

        {/* Foreground Text Content */}
        <div className="relative flex flex-col justify-end py-20 h-full z-10 container">
          <h1 className="text-5xl font-dmSans font-[600] text-slate-50 max-w-3xl">
            Advance Your HR Career with Industry-Leading Certifications
          </h1>
          <p className="text-slate-50 mt-3 max-w-2xl">
            Gain the skills, credentials, and confidence to excel in
            today&apos;s dynamic HR landscape. Whether you&apos;re starting out
            or looking to move up, Dimondra offers comprehensive HR
            certification programs according to your goals.
          </p>
          <ul className="flex text-slate-50 mt-3 justify-start gap-2">
            <li>Flexible courses |</li>
            <li>Expert trainers |</li>
            <li>Globally recognized credential</li>
          </ul>
          <div className="flex justify-start">
            <button className="text-slate-50 rounded-md mt-5 bg-dimondra-tealDark px-5 py-2">
              Get certified today
            </button>
          </div>
        </div>
      </ParallaxHero>

      <section className="py-14">
        <div className="container grid place-items-start grid-cols-[.4fr_1.6fr] gap-5 ">
          <SideBar />
          <div className=" w-full">
            <h2 className="text-4xl font-dmSans max-w-3xl text-dimondra-black font-[600]">
              FAQs
            </h2>
            <div className="mt-8 w-full">
              <HrciFaqAccordion />
            </div>
          </div>
        </div>
      </section>
      <HomeForm />
    </main>
  );
};

export const metadata: Metadata = pageMetadata({
  title: "HR Certification FAQs: aPHRi, PHRi, SPHRi & GPHR | Dimondra",
  description:
    "Answers to common questions about HRCI certifications: eligibility, exams, preparation and which certification suits your career stage.",
  path: "/services/career-development/hr/faqs",
});

export default Page;
