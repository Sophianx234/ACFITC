"use client";

import { FaHandsHelping, FaPiggyBank } from "react-icons/fa";
import { FaBowlRice } from "react-icons/fa6";
import { GiReceiveMoney } from "react-icons/gi";
import { MdHealthAndSafety, MdVolunteerActivism } from "react-icons/md";

const services = [
  {
    icon: <FaBowlRice className="text-7xl mx-auto text-gray-500" />,
    title: "Community Iftar Program",
    description:
      "Distributing nutritious Ramadan meals and food packs for women, youth, the elderly, mosques, and public institutions.",
  },
  {
    icon: <GiReceiveMoney className="text-7xl mx-auto text-gray-500" />,
    title: "Zakat al-Fitr (Eid Rice)",
    description:
      "Providing rice, oil, and cooking supplies during Eid to alleviate hardship and promote inclusivity in celebrations.",
  },
  {
    icon: <FaHandsHelping className="text-7xl mx-auto text-gray-500" />,
    title: "Cultural & Educational Outreach",
    description:
      "Seminars, workshops, and campaigns promoting Islamic heritage, education, and peaceful interfaith dialogue.",
  },
  {
    icon: <MdHealthAndSafety className="text-7xl mx-auto text-gray-500" />,
    title: "Emergency Relief",
    description:
      "Rapid humanitarian assistance for natural disasters, health needs, and communities facing urgent crises.",
  },
  {
    icon: <FaPiggyBank className="text-7xl mx-auto text-gray-500" />,
    title: "Zakat & Sadaqah",
    description:
      "Supporting structured charitable giving that funds food, health, and educational relief services.",
  },
  {
    icon: <MdVolunteerActivism className="text-7xl mx-auto text-gray-500" />,
    title: "Membership & Partnerships",
    description:
      "Collaborating with individuals, institutions, and community partners to build sustainable programs.",
  },
];

export default function CharityServices() {
  return (
    <section className="py-20 bg-white px-6 md:px-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 text-center">
        {services.map((service, index) => (
          <div key={index}>
            {service.icon}
            <h3 className="text-2xl font-bebas tracking-wide font-bold text-[#237338] mt-4 mb-2">{service.title}</h3>
            <p className="text-gray-500 max-w-xs mx-auto">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
