import SplitText from "@/components/split-text";
import BgLayer from "../../app_chunks/BgLayer";

const values = [
  {
    title: "Integrity",
    img: "/about/integrity.jpg",
    desc: "We uphold the highest standards — doing the right thing, even when it's difficult.",
  },
  {
    title: "Excellence",
    img: "/about/trophy.jpg",
    desc: "We strive for excellence in every project, continuously improving our impact.",
  },
  {
    title: "Accountability",
    img: "/about/accountablity.jpg",
    desc: "We own our actions and outcomes, staying committed from start to finish.",
  },
  {
    title: "Empathy",
    img: "/about/empathy.jpg",
    desc: "We understand and value the people behind every business decision.",
  },
];

const ApproachAndValues = () => {
  return (
    <section className="py-24 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto space-y-24">

        {/* Section Heading */}
        <div className="text-center trigger1 max-w-3xl mx-auto space-y-3">
          <SplitText
            as="h2"
            className="text-5xl font-dmSans font-[600] text-gray-900 tracking-tighter"
            type="chars, lines"
            trigger=".trigger1"
          >
            Our Approach & Values
          </SplitText>

          <SplitText
            as="p"
            className="text-gray-800 font-quicksand font-[600]"
            type="words, lines"
            trigger=".trigger1"
          >
            We do more than deliver services — we build long-term relationships
            based on trust, expertise, and shared vision.
          </SplitText>
        </div>

        {/* Our Approach */}
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className="space-y-4">
            <SplitText
              as="h3"
              className="text-4xl font-rubik lg:text-5xl font-[500] text-dimondra-black"
              type="chars, lines"
              trigger=".trigger1"
            >
              Our Approach
            </SplitText>

            <SplitText
              as="p"
              className="text-gray-900 font-quicksand font-[600] leading-relaxed"
              type="words, lines"
              trigger=".trigger1"
            >
              At Dimondra, our philosophy is rooted in partnership. We take time
              to understand each client's unique business, challenges, and
              goals. No cookie-cutter solutions — just tailored support, real
              expertise, and lasting results.
            </SplitText>

            <SplitText
              as="p"
              className="text-gray-950 font-quicksand font-[600] leading-relaxed"
              type="words, lines"
              trigger=".trigger1"
            >
              From HR and IT to operations and strategy, our services are
              designed to reduce complexity, increase efficiency, and empower
              your team to thrive.
            </SplitText>
          </div>

          <div className="rounded-3xl h-[350px] overflow-hidden shadow-lg">
            <img
              src="/services/consultation.webp"
              alt="Collaborative approach"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Our Values */}
        <div className="space-y-16 trigger2">
          <div className="text-center max-w-2xl mx-auto">
            <SplitText
              as="h3"
              className="text-3xl font-dmSans font-[600] tracking-tighter text-dimondra-black mb-2"
              type="chars, lines"
              trigger=".trigger2"
            >
              What We Stand For
            </SplitText>

            <SplitText
              as="p"
              className="text-gray-800 font-quicksand font-[600]"
              type="words, lines"
              trigger=".trigger2"
            >
              Our values shape how we think, work, and lead. They're more than
              words — they're the foundation of every decision we make.
            </SplitText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {values.map(({ title, img, desc }) => (
              <div
                key={title}
                className="group relative w-full h-[340px] [perspective:1000px]"
              >
                <div className="relative w-full h-full duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

                  {/* Front Side */}
                  <div className="absolute inset-0 bg-white rounded-xl overflow-hidden border border-gray-200 shadow flex flex-col items-center justify-center [backface-visibility:hidden]">
                    <img
                      src={img}
                      alt={title}
                      className="w-full h-full object-cover"
                    />

                    <BgLayer />

                    <h4 className="text-xl font-dmSans absolute text-dimondra-white font-[500] p-2 bg-teal-700/40 backdrop-filter rounded-md backdrop-blur-lg text-center">
                      {title}
                    </h4>
                  </div>

                  {/* Back Side */}
                  <div className="absolute inset-0 bg-teal-700 rounded-xl border border-gray-200 shadow p-6 flex flex-col justify-center items-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    <h4 className="text-2xl text-center font-semibold mb-2 text-dimondra-white">
                      {title}
                    </h4>

                    <p className="text-sm text-dimondra-white font-medium text-center">
                      {desc}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ApproachAndValues;