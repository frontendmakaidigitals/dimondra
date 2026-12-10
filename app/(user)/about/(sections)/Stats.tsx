import StatsReveal from "../client/stats-reveal";

const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "15+", label: "Countries of Operation" },
  { value: "28", label: "Languages Supported" },
  { value: "100+", label: "Businesses Served" },
  { value: "99%", label: "Client Retention Rate" },
];

const Stats = () => {
  return (
    <section className="py-16">
      <h2 className="text-5xl font-dmSans tracking-tighter text-center font-[600] text-dimondra-black container mb-10">
        By the Numbers in Dimondra
      </h2>

      <StatsReveal className="container grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-slate-200 rounded-lg p-5 stat-card"
          >
            <h3 className="text-5xl font-rubik text-center font-[500] text-dimondra-tealDark">
              {stat.value}
            </h3>

            <p className="text-dimondra-dark mt-2 text-center font-quicksand font-[600]">
              {stat.label}
            </p>
          </div>
        ))}
      </StatsReveal>
    </section>
  );
};

export default Stats;