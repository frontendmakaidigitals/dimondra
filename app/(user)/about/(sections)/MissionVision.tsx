
import SplitText from "@/components/split-text";
import CardReveal from "../client/card-reveal";

const MissionVision = () => {
  return (
    <section className="relative overflow-x-clip bg-gradient-to-b from-[10%] from-teal-800 to-[90%] to-[#EEF7FF] py-20 px-4 md:px-8">
      <div className="max-w-6xl missionTrigger mx-auto">
        <div className="text-center mb-16">
          <SplitText
            as="h2"
            className="text-5xl font-dmSans tracking-tight text-center font-[600] text-dimondra-white mb-2"
            type="chars, lines"
            trigger=".missionTrigger"
          >
            Our Mission & Vision
          </SplitText>

          <SplitText
            as="p"
            className="text-slate-100 font-quicksand font-[600] max-w-2xl mx-auto"
            type="words, lines"
            trigger=".missionTrigger"
          >
            Helping businesses grow smarter and stronger with modern,
            people-first solutions.
          </SplitText>
        </div>

        <CardReveal className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="card p-6 bg-white/30 backdrop-filter backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/40">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-6 bg-dimondra-tealDark rounded" />
              <h3 className="text-3xl font-[400] font-rubik text-gray-800">
                Our Mission
              </h3>
            </div>

            <p className="text-gray-700 mb-4 font-quicksand font-[600]">
              We help organizations work smarter, grow faster, and build
              stronger teams through expert-led services in HR, operations,
              digital, and strategic planning.
            </p>
          </div>

          {/* Vision */}
          <div className="card p-6 bg-white/30 backdrop-filter backdrop-blur-md rounded-2xl shadow-sm border border-gray-200/40">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-6 bg-dimondra-tealDark rounded" />
              <h3 className="text-3xl font-[400] text-gray-800 font-rubik">
                Our Vision
              </h3>
            </div>

            <p className="text-gray-700 mb-4 font-quicksand font-[600]">
              We aim to create a future where businesses of all sizes can
              operate efficiently and confidently, powered by the right support
              systems.
            </p>
          </div>
        </CardReveal>
      </div>
    </section>
  );
};

export default MissionVision;
