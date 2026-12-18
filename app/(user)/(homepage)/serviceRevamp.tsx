
import Image from "next/image";
import {
  Briefcase,
  ClipboardList,
  Server,
  GraduationCap,
  BarChart3,
  LifeBuoy,
} from "lucide-react";

import SplitText from "@/components/split-text";
import ServiceReveal from "./client/service-reveal";
import {
  ServiceConsultation,
  ServiceCTA,
} from "./client/service-consultation";

const services = [
  {
    title: "HR Outsourcing",
    description:
      "Streamline HR. Enhance People. Scale Smarter — with outsourcing solutions that cover everything from policy and process optimization to daily HR operations, all delivered with a global mindset and local expertise. End-to-end HR support for contracts, payroll, and employee management.",
    icon: Briefcase,
    img: "/media/homepage/services/hrOutsource.webp",
  },
  {
    title: "Remote Workforce",
    description:
      "Companies no longer need to be limited by geography when finding the perfect candidate. Across the globe organizations are now using a remote and hybrid workforce for both permanent employees and contract professionals. In doing this, they're discovering the hiring process is faster and allows them to attract a much larger talent pool.",
    icon: ClipboardList,
    img: "/media/homepage/services/remote-workforce.webp",
  },
  {
    title: "Executive Search",
    description:
      "Dimondra’s Executive Search service helps organizations identify and attract top-tier leadership talent that drives business growth and transformation. We specialize in sourcing high-caliber executives with the right expertise, cultural fit, and vision to meet your strategic goals.",
    icon: LifeBuoy,
    img: "/media/homepage/services/executive-research.webp",
  },
  {
    title: "RPO",
    description:
      "RPO services can be a game changer for businesses. By teaming up with an RPO service provider, you can access specialized recruitment expertise for scalable talent acquisition and a better candidate experience. We act as an extension of your team, blending dedicated professionals, top-notch technology, proven methods, and data insights. This helps us anticipate future talent needs and streamline every step of hiring, from sourcing to onboarding. Our goal is to align your workforce with your goals, ensuring you have the right talent to drive success.",
    icon: Server,
    img: "/media/homepage/services/rpo.webp",
  },
  {
    title: "Government Relations",
    description:
      "We provide comprehensive support to ensure your business stays compliant with local regulations. Our government relations team handles all essential documentation, licensing, and coordination with local authorities—saving you time and ensuring accuracy every step of the way. Whether you're establishing, growing, or maintaining your business, our team is here to support you with efficient, reliable, and compliant government liaison services.",
    icon: GraduationCap,
    img: "/media/homepage/services/govt-relation.webp",
  },
  {
    title: "Business Support",
    description:
      "Call centers, operational services, and business processing built for efficiency. Dimondra provides end-to-end business support solutions designed to keep your operations running smoothly. Our services include inbound and outbound call center management, customer support outsourcing, and business process outsourcing (BPO) across key functions such as admin, finance, and client handling. We act as an operational backbone that delivers reliability, responsiveness, and results — helping your teams focus on what matters most.",
    icon: BarChart3,
    img: "/media/homepage/services/business-support.webp",
  },
  {
    title: "IT & Digital Services",
    description:
      "Technology and digital marketing tailored for your business growth. At Dimondra, we combine IT expertise with creative digital strategy to help your business run smarter and grow faster. From setting up secure, scalable infrastructure to managing your digital presence, we deliver solutions that align with your goals and adapt to your needs.",
    icon: BarChart3,
    img: "/media/homepage/services/it-digital.webp",
  },
  {
    title: "Strategy & Advisory",
    description:
      "Smart planning and expert guidance to scale and strengthen your business. At Dimondra, our Strategy & Advisory services are built to support you at every step of your business lifecycle — whether you're entering a new market, restructuring your organization, or planning for sustainable growth. We work closely with you to understand your vision, assess your challenges, and design solutions that are both practical and strategic.",
    icon: BarChart3,
    img: "/media/homepage/services/strategy-advisory.webp",
  },
  {
    title: "Workplace & Facilities Outsourcing Services",
    description:
      "Our Workplace & Facilities Outsourcing Services offer end-to-end solutions to manage and support your office environment through experienced, outsourced staff. We help businesses maintain a professional, efficient, and welcoming workplace by handling daily operations and essential facility services, allowing you to focus on your core activities.",
    icon: BarChart3,
    img: "/media/homepage/services/workplace-facilities.webp",
  },
];

const ServiceRevamp = () => {
  return (
    <section className="my-20 overflow-x-clip">
      <ServiceConsultation>
        <div className="container serviceTrigger mx-auto px-4">
          <p className="text-center text-sm text-gray-500">
            Our Services
          </p>

          <SplitText
            as="h2"
            type="chars, lines"
            trigger=".serviceTrigger"
            className="text-center font-dmSans text-4xl font-semibold tracking-tighter text-dimondra-black lg:text-5xl lg:leading-[4rem]"
          >
            Empowering Your Business Vision
          </SplitText>

          <div className="mt-12 grid grid-cols-1 gap-12">
            {services.map(({ title, description, icon: Icon, img }, index) => {
              const isOdd = index % 2 !== 0;

              return (
                <article
                  key={title}
                  className={`grid grid-cols-1 items-center gap-8 rounded-3xl p-5 shadow-sm sm:p-6 lg:grid-cols-2 lg:gap-10 ${
                    isOdd
                      ? "lg:bg-gradient-to-l lg:from-dimondra-black/10"
                      : "lg:bg-gradient-to-r lg:from-dimondra-black/10"
                  }`}
                >
                  {/* Image */}
                  <ServiceReveal
                    direction={isOdd ? 100 : -100}
                    delay={index * 0.1}
                    className={`relative z-20 aspect-[16/10] overflow-hidden rounded-2xl shadow-md lg:aspect-[4/3] ${
                      isOdd ? "order-2 lg:order-1" : "order-1 lg:order-2"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${title} services by Dimondra`}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </ServiceReveal>

                  {/* Text */}
                  <ServiceReveal
                    direction={0}
                    delay={index * 0.1}
                    className={`relative z-10 flex flex-col gap-4 ${
                      isOdd ? "order-2 lg:pr-8" : "order-1 lg:pl-8"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-dimondra-teal/10">
                        <Icon
                          className="size-6 text-dimondra-teal"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-dmSans text-2xl font-bold text-slate-900 sm:text-3xl">
                        {title}
                      </h3>
                    </div>

                    <p className="text-justify font-quicksand font-semibold text-slate-700">
                      {description}
                    </p>

                    <ServiceCTA />
                  </ServiceReveal>
                </article>
              );
            })}
          </div>
        </div>
      </ServiceConsultation>
    </section>
  );
};

export default ServiceRevamp;
