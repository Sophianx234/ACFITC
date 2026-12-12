"use client";

import {
  FaBalanceScale,
  FaChartLine,
  FaHandsHelping,
  FaHeart,
  FaUsers,
} from "react-icons/fa";

const coreValues = [
  {
    icon: FaHandsHelping,
    title: "Service",
    description:
      "Committed to serving underprivileged and disadvantaged individuals.",
  },
  {
    icon: FaHeart,
    title: "Care",
    description:
      "Responsive to the unique challenges of our beneficiaries.",
  },
  {
    icon: FaChartLine,
    title: "Impact",
    description:
      "Striving for measurable and lasting improvements in livelihoods.",
  },
  {
    icon: FaBalanceScale,
    title: "Integrity",
    description:
      "Upholding honesty, transparency, and accountability.",
  },
  {
    icon: FaUsers,
    title: "Inclusivity",
    description:
      "Embracing people of all backgrounds in the spirit of humanity.",
  },
];

export default function CoreValuesSection() {
  return (
    <section id="values" className="py-16 px-6 md:px-16 bg-white text-center">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-black font-bebas uppercase">
          Our Core Values
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-gray-600 font-inter">
          Guided by unity, compassion, and service to humanity since our
          founding on April 26, 2018.
        </p>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {coreValues.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="p-6 px-4  flex flex-col items-center text-center "
              >
                <Icon className="text-5xl text-gray-500 mb-3" />
                <h3 className="text-2xl font-bebas tracking-wide font-bold font-bold text-[#237338]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
