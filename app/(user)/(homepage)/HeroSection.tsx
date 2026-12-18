
import BgLayer from "../app_chunks/BgLayer";
import SplitText from "@/components/split-text";
import HeroCardAnimation from "./client/hero-card-anim";
import ConsultationButton from "./client/consultation-button";
import { Briefcase, Globe, Headphones } from "lucide-react";

const stats = [
  {
    title: "Backed by 20+ Years of Industry Expertise",
    description:
      "Our leadership team brings decades of hands-on experience across HR, BPO, operations, and strategic advisory.",
    icon: Briefcase,
  },
  {
    title: "Built for Global-Standard Service Delivery",
    description:
      "Dimondra is founded on best practices gained from serving multinational environments, ensuring readiness for clients across regions.",
    icon: Globe,
  },
  {
    title: "Committed to Future 24/7 Support Capability",
    description:
      "Our scalable model is designed to evolve into full-time global service coverage as we grow.",
    icon: Headphones,
  },
];

const HeroSection = () => {
  return (
    <section className="relative h-[90dvh] w-full trigger lg:h-[110vh]">
      {/* Background video */}
      <div className="absolute inset-0 h-full w-full overflow-hidden">
        <video
          className="h-full w-full object-cover object-right lg:object-top"
          autoPlay
          muted
          playsInline
          loop
          preload="metadata"
          poster="/media/homepage/hero/heroPoster.webp"
          aria-hidden="true"
        >
          <source src="/media/homepage/hero/heroBg.mp4" type="video/mp4" />
        </video>
      </div>

      <BgLayer color="bg-slate-900/50" />

      {/* Hero content */}
      <div className="container relative z-20 flex h-full w-full flex-col items-center justify-center">
        <div className="text-center">
          <SplitText
            as="p"
            type="chars, lines"
            trigger=".trigger"
            delay={1}
            className="overflow-hidden font-semibold text-dimondra-white"
          >
            #1 in the Market: Dimondra
          </SplitText>

          <SplitText
            as="h1"
            type="chars, lines"
            delay={1.2}
            className="mt-3 max-w-4xl text-center font-dmSans text-3xl font-bold leading-[2.4rem] tracking-tight text-dimondra-white/80 lg:text-7xl lg:leading-[5.2rem]"
          >
            Empowering{" "}
            <span className="text-dimondra-teal">Businesses</span>,
            Enabling People.
          </SplitText>

          <p className="mx-auto mt-5 max-w-3xl rounded-lg bg-slate-50/40 px-3 py-2 text-center text-xs font-semibold text-dimondra-white backdrop-blur-md lg:text-sm">
            Comprehensive Back Office Solutions with Offshoring, Virtual
            Support, HR Excellence, Strategic Consulting, and Business Growth.
          </p>
        </div>

        <ConsultationButton />
      </div>

      {/* Expertise cards */}
      <div className="container absolute -bottom-[105%] left-1/2 z-20 grid w-full max-w-5xl -translate-x-1/2 grid-cols-1 gap-8 lg:bottom-0 lg:translate-y-1/2 lg:grid-cols-3">
        {stats.map(({ title, description, icon: Icon }, idx) => (
          <HeroCardAnimation key={title} index={idx}>
            <div className="rounded-xl border border-slate-400/20 bg-slate-50 p-5 shadow-lg">
              <Icon
                className="size-[52px] text-dimondra-teal"
                aria-hidden="true"
              />

              <div className="mt-3">
                <h2 className="font-sans text-lg font-bold">{title}</h2>
                <p className="mt-2 text-sm">{description}</p>
              </div>
            </div>
          </HeroCardAnimation>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
