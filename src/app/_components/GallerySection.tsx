"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

interface GalleryItem {
  src: string;
  alt: string;
}

const ITEMS_PER_PAGE = 12;

const galleryItems: GalleryItem[] = [
  { src: "/imgs/assets/food-1.jpg", alt: "Community outreach with students and volunteers" },
  { src: "/imgs/assets/school-12.jpg", alt: "Students studying together in classroom" },
  { src: "/imgs/assets/water-2.jpg", alt: "Children carrying water buckets with outreach leaders" },
  { src: "/imgs/assets/award-11.jpg", alt: "Community leaders holding recognition certificates" },
  { src: "/imgs/assets/food-5.jpg", alt: "Volunteers carrying Ramadan relief packages" },
  { src: "/imgs/assets/school-35.jpg", alt: "Leader reviewing student work at classroom desk" },
  { src: "/imgs/assets/comm-3.jpg", alt: "Interfaith and community leaders group photo" },
  { src: "/imgs/assets/water-10.jpg", alt: "Outreach leader assisting child washing clothes" },
  { src: "/imgs/assets/food-11.jpg", alt: "Textbook and supply distribution at school" },
  { src: "/imgs/assets/school-49.jpg", alt: "Teacher leading a lesson at the whiteboard" },
  { src: "/imgs/assets/comm-7.jpg", alt: "Leaders meeting with village residents under shade tree" },
  { src: "/imgs/assets/water-34.jpg", alt: "Leaders inspecting local stream and water access" },

  { src: "/imgs/assets/food-3.jpg", alt: "Annual Ramadan food relief packages with elders" },
  { src: "/imgs/assets/school-1.jpg", alt: "Community elder visiting students in classroom" },
  { src: "/imgs/assets/water-1.jpg", alt: "Outreach team speaking with children by the stream" },
  { src: "/imgs/assets/comm-2.jpg", alt: "Leaders praying inside local mosque" },
  { src: "/imgs/assets/food-8.jpg", alt: "Distributing food relief bags to community elders" },
  { src: "/imgs/assets/school-34.jpg", alt: "Leaders standing before ACFITC classroom banner" },
  { src: "/imgs/assets/water-43.jpg", alt: "Young boy with jerrycan near local stream" },
  { src: "/imgs/assets/award-1.jpg", alt: "Presentation of framed recognition certificates" },
  { src: "/imgs/assets/food-13.jpg", alt: "Volunteers handing out refreshments to students" },
  { src: "/imgs/assets/school-56.jpg", alt: "Teacher addressing students in classroom" },
  { src: "/imgs/assets/comm-6.jpg", alt: "Outreach leaders arriving at international airport" },
  { src: "/imgs/assets/water-19.jpg", alt: "Volunteer speaking with children along roadside" },

  { src: "/imgs/assets/food-4.jpg", alt: "Students and organizers at textbook distribution" },
  { src: "/imgs/assets/school-84.jpg", alt: "Student raising hand during classroom lesson" },
  { src: "/imgs/assets/water-21.jpg", alt: "Outreach leader at culvert and stream site" },
  { src: "/imgs/assets/comm-16.jpg", alt: "Leaders greeting at community gathering" },
  { src: "/imgs/assets/food-12.jpg", alt: "Mother and children receiving relief supplies" },
  { src: "/imgs/assets/school-53.jpg", alt: "Delegation of leaders addressing students" },
  { src: "/imgs/assets/water-47.jpg", alt: "Children washing clothes near roadside stream" },
  { src: "/imgs/assets/award-15.jpg", alt: "Awardees posing with certificates at Masjid Salam" },
  { src: "/imgs/assets/food-27.jpg", alt: "Community gathered around refreshment distribution table" },
  { src: "/imgs/assets/school-8.jpg", alt: "Students reading at wooden desks" },
  { src: "/imgs/assets/comm-11.jpg", alt: "Community elders seated at outdoor gathering" },
  { src: "/imgs/assets/food-22.jpg", alt: "Group photo of students, teachers, and volunteers" },
];

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const visibleItems = galleryItems.slice(0, visibleCount);
  const hasMore = visibleCount < galleryItems.length;
  const selectedItem = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  return (
    <section className="py-20 px-6 md:px-16 bg-gray-50">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-5xl font-bold text-black font-bebas uppercase">
          Our Work in Action
        </h2>
        <p className="mt-4     mx-auto text-gray-600 font-inter">
          A glimpse into the projects, events, and initiatives  we’ve carried out
          <br />to help communities in need.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {visibleItems.map((item, index) => (
          <div
            key={item.src}
            className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg"
            onClick={() => setSelectedIndex(index)}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={500}
              height={300}
              className="object-cover w-full h-64 transform  transition duration-300"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300"></div>
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((prev) =>
                Math.min(prev + ITEMS_PER_PAGE, galleryItems.length)
              )
            }
            className="px-8 py-3 bg-[#237338] hover:bg-[#237338]/90 text-white font-semibold rounded-lg shadow transition duration-300 cursor-pointer"
          >
            Load More
          </button>
        </div>
      )}

      

      {/* Lightbox Preview */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(null);
            }}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 p-3 rounded-full transition cursor-pointer"
          >
            <FaTimes size={20} />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 md:left-8 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 p-3 rounded-full transition cursor-pointer"
          >
            <FaChevronLeft size={22} />
          </button>

          <div
            className="flex flex-col items-center max-w-[90vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedItem.src}
              alt={selectedItem.alt}
              width={900}
              height={600}
              className="rounded-lg shadow-lg max-h-[80vh] max-w-[85vw] object-contain"
            />
            <div className="mt-3 text-center text-white">
              <p className="text-sm md:text-base font-medium">{selectedItem.alt}</p>
              <p className="text-xs text-white/70 mt-1">
                {selectedIndex + 1} / {visibleItems.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 md:right-8 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 p-3 rounded-full transition cursor-pointer"
          >
            <FaChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
