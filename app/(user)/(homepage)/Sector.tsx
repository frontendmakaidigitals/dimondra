import {
  Banknote,
  Hammer,
  Briefcase,
  ShoppingCart,
  Hotel,
  Stethoscope,
  Truck,
  Cpu,
} from "lucide-react";

import SplitText from "@/components/split-text";
import SectorCardReveal from "./client/sector-reveal";

const sectors = [
  {
    title: "Banking & Financial Services",
    description:
      "The financial sector is undergoing rapid change, requiring skilled professionals in areas like banking operations, wealth management, risk & compliance, and fintech solutions.",
    icon: Banknote,
  },
  {
    title: "Construction & Engineering",
    description:
      "We support major infrastructure, construction, and engineering projects by supplying skilled talent that drives progress and supports urban development across the region.",
    icon: Hammer,
  },
  {
    title: "Corporate Services",
    description:
      "We place top-tier talent across finance, HR, legal, strategy, and executive roles—ensuring your core functions run seamlessly.",
    icon: Briefcase,
  },
  {
    title: "Commercial & Sales",
    description:
      "We support growth by placing professionals in sales, business development, and customer success roles.",
    icon: ShoppingCart,
  },
  {
    title: "Hospitality, Retail & Events",
    description:
      "We provide staffing solutions for hotels, restaurants, retail chains, and live event operations.",
    icon: Hotel,
  },
  {
    title: "Pharmaceutical & Healthcare",
    description:
      "We connect providers with top professionals in clinical, regulatory, research, and pharmaceutical fields.",
    icon: Stethoscope,
  },
  {
    title: "Logistics & Supply Chain",
    description:
      "We offer recruitment for logistics, procurement, and warehousing to support global supply chains.",
    icon: Truck,
  },
  {
    title: "Technology & Digital",
    description:
      "We source talent for software, cybersecurity, data, cloud, and emerging technologies.",
    icon: Cpu,
  },
];

const Sector = () => {
  return (
    <section className="relative bg-teal-800 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="sectorTrigger mx-auto max-w-2xl lg:mx-0">
          <SplitText
            as="h2"
            type="chars, lines"
            trigger=".sectorTrigger"
            className="mt-1 text-center font-dmSans text-5xl font-[600] leading-[4.5rem] tracking-tighter text-dimondra-white lg:text-start lg:text-6xl"
          >
            Sectors
          </SplitText>

          <SplitText
            as="p"
            type="words, lines"
            trigger=".sectorTrigger"
            delay={1}
            className="mt-4 text-center font-quicksand font-[600] text-slate-50 lg:text-start"
          >
            From technology to logistics, construction to finance — Dimondra
            delivers strategic workforce solutions across industries. Here&apos;s
            where we shine:
          </SplitText>
        </div>

        {/* Cards */}
        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((sector, index) => {
            const Icon = sector.icon;

            return (
              <SectorCardReveal key={sector.title} index={index}>
                <div className="flex h-full flex-col items-center text-center">
                  <Icon className="mb-4 h-12 w-12 text-white" />

                  <h3 className="font-dmSans text-xl font-semibold text-white">
                    {sector.title}
                  </h3>

                  <p className="mt-2 font-quicksand text-sm font-medium text-slate-100">
                    {sector.description}
                  </p>
                </div>
              </SectorCardReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Sector;