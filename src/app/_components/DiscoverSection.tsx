"use client";

import DiscoverCard from "./DiscoverCard";

export default function DiscoverSection() {
  return (
    <section id="programs" className="py-20 px-6 md:px-16 bg-white text-gray-700">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-black font-bebas uppercase">
          Discover Our Programs
        </h2>
        <p className="mt-4 max-w-2xl mx-auto leading-7 font-inter text-gray-500">
          Through relief services, cultural outreach, and sustainable community
          programs, we bring hope and lasting impact to vulnerable populations.
        </p>
      </div>

      {/* Section 1: Cultural & Educational Outreach */}
      <DiscoverCard
        title="Cultural & Educational Outreach"
        src="/imgs/assets/school-8.jpg"
        stats={[
          { number: 15, label: "Schools" },
          { number: 1039, label: "Students" },
        ]}
        description="Organizing seminars, workshops, and educational support to promote Islamic values, cultural heritage, and interfaith understanding."
      />
      <DiscoverCard
        title="Community Iftar & Eid Rice Project"
        src="/imgs/assets/food-13.jpg"
        reverse={true}
        stats={[
          { number: 3298, label: "Meals & Packs" },
          { number: 38, label: "Communities" },
        ]}
        description="Distributing nutritious Ramadan meals and Zakat al-Fitr food parcels to women, youth, the elderly, mosques, and public institutions."
      />
<DiscoverCard
  title="Health & Emergency Relief"
  description="Responding to natural disasters, crises, and underserved communities with medical outreach, clean water support, and humanitarian aid."
  src="/imgs/med-1.jpg"
  stats={[
    { number: 12, label: "Medical Camps" },
    { number: 820, label: "Patients Treated" },
    { number: 150, label: "Volunteers Engaged" },
  ]}
/>

      {/* Section 2: Feeding Children */}
      
    </section>
  );
}
