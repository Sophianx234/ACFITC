"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface ProjectSlide {
  category: string;
  title: string;
  src: string;
  purpose: string;
  activity: string;
}

const PROJECT_SLIDES: ProjectSlide[] = [
  {
    category: "Award & Recognition",
    title: "Community & Interfaith Leadership Honors",
    src: "/imgs/assets/award-11.jpg",
    activity:
      "Community elders, religious leaders, and civic representatives gathered at Masjid Salam to present framed certificates of recognition.",
    purpose:
      "To honor dedicated leaders advancing interfaith dialogue, cultural unity, and humanitarian service across communities.",
  },
  {
    category: "Food Relief",
    title: "Annual Ramadan Food Relief & Iftar Program",
    src: "/imgs/assets/food-3.jpg",
    activity:
      "Volunteers and leaders distributed essential food packages to elders, families, and vulnerable community members.",
    purpose:
      "To alleviate food insecurity during Ramadan and ensure families can observe the season with dignity and nourishment.",
  },
  {
    category: "Community Outreach",
    title: "Cross-Community & Mosque Partnerships",
    src: "/imgs/assets/comm-3.jpg",
    activity:
      "Delegations of Islamic scholars and community organizers met with local leaders to strengthen collaboration on social initiatives.",
    purpose:
      "To build lasting partnerships that promote peaceful coexistence, shared responsibility, and grassroots support.",
  },
  {
    category: "Education & Schools",
    title: "Classroom Desks & Student Support Initiative",
    src: "/imgs/assets/school-103.jpg",
    activity:
      "The Center delivered newly built wooden classroom desks and met with students and teachers at partner schools.",
    purpose:
      "To equip underserved schools with proper seating and learning resources so children can study in comfort and focus.",
  },
  {
    category: "Clean Water Outreach",
    title: "Rural Water Access & Youth Assessment",
    src: "/imgs/assets/water-34.jpg",
    activity:
      "Leadership visited rural roadside streams and water collection points to observe daily challenges faced by local children.",
    purpose:
      "To assess unsafe water sources firsthand and plan sustainable clean-water and hygiene interventions for rural communities.",
  },
];

const SLIDE_INTERVAL_MS = 5000;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

export default function ProjectsSection() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % PROJECT_SLIDES.length, 1]);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goTo = (nextIndex: number) => {
    const dir = nextIndex >= index ? 1 : -1;
    setSlide([nextIndex, dir]);
  };

  const handlePrev = () => {
    setSlide(([prev]) => [
      (prev - 1 + PROJECT_SLIDES.length) % PROJECT_SLIDES.length,
      -1,
    ]);
  };

  const handleNext = () => {
    setSlide(([prev]) => [(prev + 1) % PROJECT_SLIDES.length, 1]);
  };

  const current = PROJECT_SLIDES[index];

  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-16 bg-gray-50 text-gray-800"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-black font-bebas uppercase">
            Our Projects in Focus
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-gray-600 font-inter">
            A closer look at the initiatives we carry out across education, food
            relief, clean water, and community leadership.
          </p>
        </div>

        <div className="relative overflow-hidden   p-6 md:p-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.src}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
            >
              <div className="relative w-full h-80 md:h-96 rounded-xl overflow-hidden shadow">
                <Image
                  src={current.src}
                  alt={current.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="text-left space-y-4">
                <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full  ">
                  {current.category}
                </span>
                <h3 className="text-4xl font-bebas font-bold text-black tracking-wide">
                  {current.title}
                </h3>
                <p className="text-gray-700 leading-7">{current.activity}</p>
                <p className="text-gray-600 leading-7  ">
                  {current.purpose}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous project"
            onClick={handlePrev}
            className="p-2.5 rounded-full  text-gray-700 hover:bg-[#237338] hover:text-white hover:border-[#237338] transition cursor-pointer"
          >
            <FaChevronLeft size={14} />
          </button>

          <div className="flex items-center gap-2">
            {PROJECT_SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`View ${slide.category}`}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  i === index
                    ? "w-8 bg-[#237338]"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next project"
            onClick={handleNext}
            className="p-2.5 rounded-full  text-gray-700 hover:bg-[#237338] hover:text-white hover:border-[#237338] transition cursor-pointer"
          >
            <FaChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
