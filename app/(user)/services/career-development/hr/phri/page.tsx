import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
import React from "react";
import ParallaxHero from "../../../client/parallax-hero";
import { getHrPackage } from "@/lib/hr-packages";
import SideBar from "../(sideBar)/sideBar";
import RightSide from "../(sideBar)/RightSide";
import HomeForm from "../../../../(homepage)/HomeForm";
import BgLayer from "../../../../app_chunks/BgLayer";
// Re-fetch package pricing from Firestore at most once a minute.
export const revalidate = 60;

const Page = async () => {
  const packageData = await getHrPackage("phri");

  return (
    <main>
      <ParallaxHero
        alt="HRCI HR certification preparation with Dimondra in Dubai"
        src="https://images.unsplash.com/photo-1698047681452-08eba22d0c64?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        className="relative h-[80vh] overflow-hidden"
        imgClassName="w-full h-full object-cover object-top absolute inset-0 z-0"
      >
        <BgLayer />

        {/* Foreground Text Content */}
        <div className="relative flex flex-col justify-end py-20 h-full z-10 container">
          <h1 className="text-5xl font-dmSans font-[600] text-slate-50 max-w-3xl">
            Advance Your Global HR Expertise with the PHRi Certification
          </h1>
          <p className="text-slate-50 mt-3 max-w-2xl">
            The PHRi is a globally recognized credential for HR professionals
            with operational and tactical experience. Offered by HRCI®, it
            validates your ability to implement HR programs, interpret policy,
            and manage key HR functions across international contexts. Ideal for
            mid-level HR professionals looking to enhance their credibility and
            advance their careers in a global environment.
          </p>

          <div className="flex justify-start">
            <button className="text-slate-50 rounded-md mt-5 bg-dimondra-tealDark px-5 py-2">
              Get certified today
            </button>
          </div>
        </div>
      </ParallaxHero>

      <section className="py-14">
        <div className="container grid place-items-start grid-cols-1 lg:grid-cols-[.4fr_1.3fr_.7fr] gap-8">
          <SideBar />
          <div>
            <h2 className="text-4xl font-dmSans max-w-3xl text-dimondra-black font-[600]">
              PHRi (Professional in Human Resources – International)
            </h2>
            <img src={"/phri.png"} alt="PHRi certification badge" className="py-12" />
            <ul className="space-y-7">
              <li className="space-y-2">
                <h2 className="text-xl font-rubik font-[600]">
                  Is this Certification Right for Me?
                </h2>
                <p className="font-rubik">
                  Advance your HR career with global recognition through the
                  &nbsp;
                  <strong>
                    Professional in Human Resources – International™ (PHRi™)
                  </strong>{" "}
                  &nbsp; certification. Designed for current HR practitioners,
                  the PHRi focuses on practical, operational HR functions
                  including recruitment, employee relations, compensation, and
                  HR administration within an international framework. This
                  certification is ideal for professionals aiming to validate
                  their knowledge and move into mid- to senior-level HR roles
                  globally.
                </p>
              </li>
              <li className="space-y-2">
                <h2 className="text-xl font-rubik font-[600]">
                  Am I Eligible?
                </h2>
                <p className="font-rubik">
                  To be eligible for the PHRi™, you must meet one of the
                  following criteria based on your education and experience:
                </p>
                <ul className="list-disc ml-4 space-y-1">
                  <li>
                    At least 1 year of professional-level HR experience with a
                    Master&apos;s degree or higher
                  </li>
                  <li>
                    At least 2 years of experience with a Bachelor&apos;s degree
                  </li>
                  <li>
                    At least 4 years of experience with less than a
                    Bachelor&apos;s degree.
                  </li>
                </ul>
              </li>
              <li className="space-y-2">
                <h2 className="text-xl font-rubik font-[600]">
                  What Is the Exam Format & Length?
                </h2>
                <ul className="list-disc ml-4 space-y-1">
                  <li>
                    Exam Length: 90 scored questions (multiple-choice questions)
                    + 25 pretest questions
                  </li>
                  <li>
                    Duration: 2 hours and 15 minutes (plus 30 minutes
                    administration time){" "}
                  </li>
                  <li>
                    Delivery: Computer-based test available online or at
                    approved global test centers.
                  </li>
                </ul>
              </li>
              <li className="space-y-2">
                <h2 className="text-xl font-rubik font-[600]">
                  How Much Does the PHRi™ Cost?
                </h2>
                <p>
                  <strong>Total Cost:</strong> USD Exam Fee*: $400 + Application
                  Fee: $100
                  <span className="inline-block text-sm font-quicksand">
                    (This includes both the application and exam fees.)
                  </span>
                </p>
                <p className="text-sm font-quicksand">
                  **Note: Once your exam application is approved, fees are
                  non-refundable regardless of changes to your testing plans.
                </p>
              </li>
              <li className="space-y-2">
                <h2 className="text-xl font-rubik font-[600]">
                  When Can I Take the Exam?
                </h2>
                <p>
                  {" "}
                  PHRi™ testing is offered year-round, depending on the
                  availability of test centers or online testing slots.
                </p>
              </li>
              <li className="space-y-2">
                <p>
                  The PHRi™ credential is valid for{" "}
                  <strong>three years</strong>. To maintain it, you must either:
                </p>
                <ul className="space-y-1 ml-4 list-disc">
                  <li>Earn 60 recertification credits over three years, or</li>
                  <li>
                    Retake and pass the exam before your certification expires.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <RightSide
            price={400}
            name={"phri"}
            Price={
              <>
                <span className="line-through  text-red-500 border-red-400">
                  ${packageData.orgPrice}
                </span>
                &nbsp; &nbsp;
                <span className="text-slate-950">
                  {" "}
                  ${packageData.discountedPrice}
                </span>
              </>
            }
          />
        </div>
      </section>
      <HomeForm />
    </main>
  );
};

export const metadata: Metadata = pageMetadata({
  title: "PHRi Certification Guidance in Dubai | Dimondra",
  description:
    "Prepare for the HRCI PHRi certification: eligibility, exam content and study support for HR professionals, from Dimondra in Dubai.",
  path: "/services/career-development/hr/phri",
});

export default Page;
