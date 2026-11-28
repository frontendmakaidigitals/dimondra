
import {
  Users,
  Globe,
  Building2,
  ShieldCheck,
  MessageCircle,
  FileCheck,
} from "lucide-react";

import BgLayer from "../../app_chunks/BgLayer";
import SplitText from "@/components/split-text";
import ListReveal from "../client/list-reveal";

const list = [
  {
    label: "One partner for HR, IT, admin, legal & strategy",
    icon: Users,
  },
  {
    label: "Deep market knowledge with personalized service",
    icon: Globe,
  },
  {
    label: "Solutions for all business sizes",
    icon: Building2,
  },
  {
    label: "Reliable support for local and international operations",
    icon: ShieldCheck,
  },
  {
    label: "Fast setup and clear communication.",
    icon: MessageCircle,
  },
  {
    label: "Compliance with all local regulations",
    icon: FileCheck,
  },
];

const Choose = () => {
  return (
    <section className="py-14 bg-teal-800">
      <div className="container grid chooseTrigger grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6">
        <div className="w-full">
          <SplitText
            as="h2"
            className="text-[3.4rem] font-dmSans text-dimondra-white font-[600] tracking-tighter"
            type="chars, lines"
            trigger=".chooseTrigger"
          >
            Why Choose Dimondra?
          </SplitText>

          <SplitText
            as="p"
            className="mt-1 font-quicksand font-[600] text-dimondra-white"
            type="words, lines"
            trigger=".chooseTrigger"
          >
            At Dimondra, we make business easier. We offer all the support you
            need. HR, IT, admin, legal, and strategy — in one place. Our team
            understands your goals and works with you to achieve them.
            We&nbsp;re not just service providers, we&nbsp;re your trusted
            partners. Whether you&nbsp;re a small business or a growing company,
            our solutions are flexible, practical, and built to fit your needs.
            With us, you get clear communication, fast setup, and expert help
            every step of the way.
          </SplitText>

          <div className="mt-6">
            <h3 className="text-lg font-rubik font-[600] tracking-tight text-dimondra-white">
              We make operations easier and more effective every step of the
              way.
            </h3>

            <ListReveal className="mt-5 space-y-6">
              {list.map((item, idx) => {
                const Icon = item.icon;

                return (
                  <li key={idx} className="flex items-start gap-3">
                    <div>
                      <div className="bg-dimondra-white rounded-sm">
                        <Icon className="size-[24px] p-1 text-teal-950 mt-[1px]" />
                      </div>
                    </div>

                    <span className="text-dimondra-white font-quicksand font-[500]">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ListReveal>
          </div>
        </div>

        <div className="h-[400px] lg:h-[600px] w-full relative z-10">
          <BgLayer color="bg-lime-300/30 blur-[12rem]" />

          <div className="absolute h-[350px] lg:h-[500px] top-5 left-0 w-[240px] lg:w-[280px] overflow-hidden rounded-[50px] lg:rounded-[90px]">
            <img
              src="/services/callCenter2.webp"
              alt="Team celebrating together"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute h-[400px] lg:h-[500px] top-28 right-0 w-[240px] lg:w-[280px] overflow-hidden rounded-[50px] lg:rounded-[90px]">
            <img
              src="/services/vision.webp"
              alt="Creative professional at work"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choose;
