import BgLayer from "../../app_chunks/BgLayer";
import SplitText from "@/components/split-text";
import ConsultationTrigger from "../client/consultation-trigger";

const HeroSection = () => {
  return (
    <section className="relative h-[95vh] w-full">
      {/* Background images */}
      <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-3 gap-x-1">
        <img
          src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2940"
          alt="Business consultation"
          className="w-full h-full object-cover"
        />
        <img
          src="https://images.unsplash.com/photo-1709715357479-591f9971fb05?q=80&w=2942"
          alt="Business collaboration"
          className="w-full h-full object-cover"
        />
        <img
          src="https://images.unsplash.com/photo-1541726260-e6b6a6a08b27?q=80&w=2959"
          alt="Business workspace"
          className="w-full h-full object-cover"
        />
      </div>

      <BgLayer color="bg-slate-950/50" />

      <div className="relative z-10 container h-full flex flex-col items-center justify-center">
        <div className="text-slate-50 flex flex-col items-center">

          <SplitText
            as="p"
            className="aboutHead px-2 text-xs"
            type="chars, lines"
            delay={1.2}
          >
            About Us
          </SplitText>

          <SplitText
            as="h1"
            className="aboutText text-4xl lg:text-6xl text-center font-[600] max-w-3xl mt-2"
            type="chars, lines"
            delay={1.6}
          >
            Simplifying Business with Expert Support Services
          </SplitText>

          <SplitText
            as="p"
            className="aboutPara max-w-3xl mt-3 text-center font-quicksand font-[600]"
            type="words, lines"
            delay={2}
          >
            Dimondra is a multi-service business support company that provides
            solutions across HR, IT, digital, legal, and strategic operations.
          </SplitText>

          <ConsultationTrigger />

        </div>
      </div>
    </section>
  );
};

export default HeroSection;