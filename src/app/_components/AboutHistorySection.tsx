"use client";

const milestones = [
  {
    period: "April 26, 2018",
    title: "Founding & Adoption of the Constitution",
    description:
      "Founding members formally established the African Center for Islamic Culture (ACFITC) as a legally registered, non-governmental, non-profit, and non-political organization rooted in unity, compassion, and service to humanity.",
  },
  {
    period: "Food & Seasonal Relief",
    title: "Community Iftar & Zakat al-Fitr (Eid Rice Project)",
    description:
      "Launched structured Ramadan food relief and Eid food parcel distributions, providing nutritious meals, rice, oil, and cooking supplies to women, youth, the elderly, mosques, and public institutions.",
  },
  {
    period: "Education, Water & Dialogue",
    title: "Expanding Community & Interfaith Outreach",
    description:
      "Grew grassroots initiatives across schools and rural communities, supplying classroom desks and learning materials, assessing clean water access in underserved areas, and fostering interfaith dialogue with partners including Masjid Salam.",
  },
  {
    period: "Today",
    title: "Accountable Governance & Sustainable Impact",
    description:
      "Guided by our Board of Trustees, Executive Council, General Assembly, and Advisory Board with annual financial audits, ACFITC continues expanding national and international partnerships to bring lasting relief and hope.",
  },
];

export default function AboutHistorySection() {
  return (
    <section
      id="about"
      className="py-20 px-6 md:px-16 bg-white text-gray-800"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-black font-bebas uppercase">
            About the Organization
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-gray-600 font-inter">
            Our journey from our founding on April 26, 2018 to our ongoing
            humanitarian, educational, and cultural work today.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Organization Overview */}
          <div className="space-y-4 text-justify text-gray-700 leading-7 text-base md:text-lg">
            <p>
              The{" "}
              <span className=" ">
                African Center for Islamic Culture (ACFIC)
              </span>{" "}
              is a legally registered, non-governmental, non-profit, and
              non-political organization committed to relief services, cultural
              awareness, and sustainable development for vulnerable populations
              across Africa and beyond.
            </p>
            <p>
              Built on unity, compassion, and transparent stewardship, the
              Center is financed through donations, grants, endowments, and
              lawful fundraising. With financial records audited annually, every
              resource goes directly toward our mission, community programs, and
              partnerships.
            </p>
          </div>

          {/* History Timeline */}
          <div className="relative  space-y-8">
            {milestones.map((item) => (
              <div key={item.title} className="relative">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider  mb-1">
                  {item.period}
                </span>
                <h3 className="text-2xl font-bebas font-bold text-black tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-1 md:text-lg text-justify text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
