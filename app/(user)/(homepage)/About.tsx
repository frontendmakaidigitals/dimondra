
import Image from "next/image";
import { Globe, Users } from "lucide-react";
import SplitText from "@/components/split-text";
import AboutCTA from "./client/about-cta";

const About = () => {
  return (
    <section
      aria-labelledby="about-heading"
      className="bg-teal-800 pb-12 pt-[55rem] lg:pt-52"
    >
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-2 lg:place-items-center">
        {/* About image */}
        <div className="relative h-[350px] w-full overflow-hidden lg:h-[570px]">
          <svg
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <filter id="about-wavy-border">
                <feTurbulence
                  x="0"
                  y="0"
                  baseFrequency="0.2"
                  numOctaves="5"
                  seed="4"
                />
                <feDisplacementMap in="SourceGraphic" scale="10" />
              </filter>
            </defs>

            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill="none"
              stroke="white"
              strokeWidth="10"
              filter="url(#about-wavy-border)"
            />
          </svg>

          <Image
            src="/media/homepage/aboutHero.webp"
            alt="Dimondra business and people solutions"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* About content */}
        <div className="Abouttrigger text-dimondra-white">
          <SplitText
          as="h2"
          type="chars, lines"
          trigger=".Abouttrigger"
          className="mt-3 font-dmSans text-4xl font-semibold tracking-tighter leading-tight lg:text-5xl lg:leading-[3.4rem]"
        >
          Helping Your Business Grow. Helping Your People Thrive
        </SplitText>

          <p className="mt-5 text-justify font-quicksand font-medium text-dimondra-white/80">
            At Dimondra, we do more than just outsourcing; we partner with
            businesses to build smarter, stronger, and more efficient
            operations. With a deep understanding of what organizations need,
            we deliver tailored solutions across HR, recruitment,
            administration, IT, legal, marketing, and government relations. Our
            mission is simple: to support your growth while enabling your
            people to thrive. Whether you&apos;re scaling up, entering a new
            market, or streamlining operations, Dimondra offers a one-stop hub
            for integrated business support. We combine global expertise with
            local insight to help you grow compliantly, confidently, and
            competitively.
          </p>

          {/* Key strengths */}
          <div className="mt-5 space-y-5">
            <div className="flex items-start gap-4">
              <Globe
                className="mt-1 size-6 shrink-0 text-slate-50"
                aria-hidden="true"
              />

              <div>
                <h3 className="font-dmSans text-lg font-semibold text-dimondra-white">
                  Global Capability, Local Focus
                </h3>

                <p className="font-quicksand text-sm font-semibold text-dimondra-white/80">
                  Serving clients across the UAE, GCC, and beyond with
                  region-specific insights.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Users
                className="mt-1 size-6 shrink-0 text-slate-50"
                aria-hidden="true"
              />

              <div>
                <h3 className="font-dmSans text-lg font-semibold text-dimondra-white">
                  Experienced Specialists
                </h3>

                <p className="font-quicksand text-sm font-semibold text-dimondra-white/80">
                  A team of trusted experts bringing deep industry knowledge
                  and hands-on experience.
                </p>
              </div>
            </div>
          </div>

          <AboutCTA />
        </div>
      </div>
    </section>
  );
};

export default About;
