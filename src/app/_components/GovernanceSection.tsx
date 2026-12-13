"use client";

import { FaHandshake, FaShieldAlt, FaSitemap, FaUserPlus } from "react-icons/fa";

const governancePillars = [
  {
    icon: FaSitemap,
    title: "Governance Structure",
    items: [
      "Board of Trustees: Sets the organization's direction, oversees policies, and ensures accountability.",
      "Executive Council: Manages day-to-day operations and carries out community programs.",
      "General Assembly: Brings all members together once a year to review progress and propose improvements.",
      "Advisory Board: Offers expert guidance on cultural, religious, and community development matters.",
    ],
  },
  {
    icon: FaShieldAlt,
    title: "Finance & Accountability",
    items: [
      "Financed through donations, grants, endowments, and lawful fundraising",
      "Transparent financial records audited annually",
      "All resources dedicated solely to the Center's mission and programs",
    ],
  },
  {
    icon: FaUserPlus,
    title: "Membership",
    items: [
      "Open to individuals, organizations, and institutions aligned with our mission",
      "Categories: Regular Members, Honorary Members, and Institutional Partners",
    ],
  },
  {
    icon: FaHandshake,
    title: "Partnerships",
    items: [
      "Collaborating with national and international organizations, government bodies, academic institutions, and religious groups",
      "Encouraging interfaith and intercultural dialogue for peaceful coexistence",
    ],
  },
];

export default function GovernanceSection() {
  return (
    <section
      id="governance"
      className="py-20 px-6 md:px-16 bg-[#EFDECD]/50 text-gray-800"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-black font-bebas uppercase">
            Governance &amp; Accountability
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-gray-600 font-inter">
            A legally registered, non-governmental, non-profit, and non-political
            organization committed to transparency and community partnership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {governancePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="text-2xl text-[#237338]" />
                  <h3 className="text-2xl font-bebas tracking-wide font-bold text-black">
                    {pillar.title}
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 leading-relaxed list-disc pl-5">
                  {pillar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
