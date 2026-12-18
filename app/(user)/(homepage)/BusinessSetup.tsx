import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  CircleCheck,
  Globe2,
  Landmark,
} from "lucide-react";

import { SETUP_PAGE } from "../services/business-services/_components/guides";

const included = [
  "Company registration",
  "Trade name and approvals",
  "Trade licence and renewals",
  "Visas and Emirates ID",
  "Bank account support",
  "Legal documents and PRO",
];

const companyTypes = [
  {
    title: "Mainland Company",
    description:
      "Licensed by the emirate's economic department, so you can trade directly with customers across the country.",
    points: [
      "Sell anywhere in the UAE",
      "Bid for government work",
      "Full foreign ownership for most activities",
    ],
    bestFor: "Shops, restaurants, contractors and local services",
    icon: Building2,
  },
  {
    title: "Free Zone Company",
    description:
      "Registered with one of 40+ free zones, many of them built around an industry such as media, tech or trading.",
    points: [
      "100% foreign ownership",
      "Packages with or without visas",
      "Shared desk options to keep costs down",
    ],
    bestFor: "Online, consulting and international businesses",
    icon: Globe2,
  },
  {
    title: "Offshore Company",
    description:
      "A company for holding assets and doing business outside the UAE, with no physical office needed.",
    points: [
      "100% foreign ownership",
      "Hold shares and property",
      "Registered agent and address arranged",
    ],
    bestFor: "Investors and holding companies",
    icon: Landmark,
  },
];

const steps = [
  {
    title: "Free Consultation",
    description: "Tell us your activity, visas needed and budget.",
  },
  {
    title: "Choose Your Location",
    description: "Compare your options, with a clear quote for each.",
  },
  {
    title: "Name & Approvals",
    description: "We reserve your trade name and prepare the documents.",
  },
  {
    title: "Licence Issued",
    description: "We submit the application and your company is official.",
  },
  {
    title: "Visas & Bank Account",
    description: "We process visas and support your bank application.",
  },
];

/** Introduces business setup and links to its landing page. */
const BusinessSetup = () => (
  <section aria-labelledby="business-setup-heading" className="mt-20">
    <div className="container space-y-6">
      {/* Intro */}
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-md lg:grid-cols-2">
        <div className="relative min-h-[240px] sm:min-h-[320px]">
          <Image
            fill
            alt="Business owner working in front of the Dubai skyline"
            className="object-cover object-[78%_center]"
            sizes="(min-width: 1024px) 50vw, 100vw"
            src="/services/dubai-skyline-hero.jpg"
          />
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-sm font-semibold text-teal-700">
            Company Formation
          </p>
          <h2
            className="mt-1 font-dmSans text-4xl font-semibold leading-tight tracking-tighter text-dimondra-black lg:text-5xl lg:leading-[3.4rem]"
            id="business-setup-heading"
          >
            Business Setup in Dubai &amp; the UAE
          </h2>
          <p className="mt-4 font-quicksand font-semibold text-slate-700">
            Planning to open a company? We help you choose between mainland,
            free zone and offshore, then handle the registration from your first
            application to your licence.
          </p>
          <p className="mt-3 font-quicksand font-semibold text-slate-700">
            You work with one team throughout, whether you are starting in
            Dubai, Sharjah, Ajman or another emirate.
          </p>

          <h3 className="mt-6 font-dmSans text-lg font-bold text-slate-900">
            What We Handle For You
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {included.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 font-quicksand text-sm font-semibold text-slate-700"
              >
                <CircleCheck
                  aria-hidden="true"
                  className="size-5 shrink-0 text-teal-700"
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 font-quicksand text-sm font-semibold text-white transition-colors duration-200 hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
              href={SETUP_PAGE}
            >
              Explore Business Setup
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 font-quicksand text-sm font-semibold text-dimondra-black transition-colors duration-200 hover:border-teal-800 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2"
              href={`${SETUP_PAGE}#packages`}
            >
              View Setup Packages
            </Link>
          </div>
        </div>
      </div>

      {/* Company types */}
      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {companyTypes.map(
          ({ title, description, points, bestFor, icon: Icon }) => (
            <li
              key={title}
              className="flex flex-col rounded-3xl bg-white p-6 shadow-md sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-dimondra-teal/10">
                  <Icon aria-hidden="true" className="size-6 text-teal-700" />
                </span>
                <h3 className="font-dmSans text-xl font-bold text-slate-900">
                  {title}
                </h3>
              </div>
              <p className="mt-4 font-quicksand text-sm font-semibold text-slate-600">
                {description}
              </p>
              <ul className="mb-5 mt-4 space-y-2">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 font-quicksand text-sm font-semibold text-slate-800"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-teal-700"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-slate-200 pt-4 font-quicksand text-sm font-semibold text-slate-600">
                <span className="font-bold text-slate-900">Good for:</span>{" "}
                {bestFor}
              </p>
            </li>
          ),
        )}
      </ul>

      {/* Steps */}
      <div className="rounded-3xl bg-teal-800 p-6 text-white sm:p-8 lg:p-10">
        <h3 className="font-dmSans text-2xl font-semibold tracking-tight sm:text-3xl">
          How Your Company Gets Set Up
        </h3>
        <ol className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ title, description }, index) => (
            <li key={title} className="flex gap-4 lg:block">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white font-dmSans font-bold text-teal-800"
              >
                {index + 1}
              </span>
              <div>
                <h4 className="font-dmSans font-semibold leading-snug lg:mt-3">
                  {title}
                </h4>
                <p className="mt-1 font-quicksand text-sm font-semibold text-white/80">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default BusinessSetup;
