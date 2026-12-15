import Image from "next/image";
import {
  Layers,
  Users2,
  Settings2,
  Globe2,
  Headset,
  LineChart,
} from "lucide-react";

import BgLayer from "../app_chunks/BgLayer";
import SplitText from "@/components/split-text";
import NumberReveal from "./client/number-reveal";

const highlights = [
  {
    title: "End-to-End Services",
    description: "Everything your business needs, under one roof.",
    icon: Layers,
  },
  {
    title: "Experienced Team",
    description: "Led by certified experts with the latest market insight.",
    icon: Users2,
  },
  {
    title: "Custom Solutions",
    description: "Expert support that fits your goals and industry.",
    icon: Settings2,
  },
  {
    title: "Global & Local Reach",
    description: "We blend international expertise with regional knowledge.",
    icon: Globe2,
  },
  {
    title: "Dedicated 24/7 Support",
    description: "We work as an extension of your team, not just a vendor.",
    icon: Headset,
  },
  {
    title: "Proven Results",
    description: "Track record of driving growth, efficiency, and impact.",
    icon: LineChart,
  },
];

const Choose = () => {
  return (
    <section className="my-28">
      <div className="container chooseTrigger">
        <SplitText
          as="h2"
          type="chars, lines"
          trigger=".chooseTrigger"
          className="mt-1 text-center font-dmSans text-6xl font-[600] leading-[3.5rem] tracking-tighter text-dimondra-black"
        >
          Why Choose <span className="text-dimondra-teal">Dimondra?</span>
        </SplitText>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-3">
          {highlights.map((item, index) => (
            <article
              key={item.title}
              className="relative overflow-hidden rounded-2xl px-5 pt-8 pb-6"
            >
              <BgLayer color="z-10 bg-black/50" />

              <Image
                src={`/choose${index + 1}.webp`}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />

              <NumberReveal
                number={`0${index + 1}`}
                index={index}
              />

              <div className="relative z-10 mt-3">
                <h3 className="font-dmSans text-2xl font-[600] tracking-tight text-dimondra-white">
                  {item.title}
                </h3>

                <p className="mt-2 font-quicksand font-[600] text-dimondra-white/90">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Choose;