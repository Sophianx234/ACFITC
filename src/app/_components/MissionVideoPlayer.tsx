"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaPlay, FaTimes } from "react-icons/fa";

const MISSION_VIDEOS = [
  "/imgs/assets/award-1.mp4",
  "/imgs/assets/comm-4.mp4",
];

export default function MissionVideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoIndex, setVideoIndex] = useState(0);

  const handleNext = () => {
    setVideoIndex((prev) => (prev + 1) % MISSION_VIDEOS.length);
  };

  const handlePrev = () => {
    setVideoIndex(
      (prev) => (prev - 1 + MISSION_VIDEOS.length) % MISSION_VIDEOS.length
    );
  };

  return (
    <div className="relative flex items-center justify-center h-[26rem] w-full overflow-hidden bg-black">
      <AnimatePresence mode="sync">
        {!isPlaying ? (
          <motion.div
            key="thumbnail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {/* Play button */}
            <div className="relative z-10 flex items-center justify-center">
              {[0, 1].map((delay) => (
                <motion.span
                  key={delay}
                  aria-hidden="true"
                  initial={{ scale: 1, opacity: 0.65 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay,
                    ease: "easeOut",
                  }}
                  className="pointer-events-none absolute size-16 rounded-full bg-white/70"
                />
              ))}
              <button
                type="button"
                aria-label="Play mission video"
                onClick={() => {
                  setVideoIndex(0);
                  setIsPlaying(true);
                }}
                className="relative flex hover:scale-110 group border border-transparent hover:border-black cursor-pointer items-center justify-center duration-150 bg-white size-16 rounded-full z-10 shadow-md"
              >
                <FaPlay className="z-10 size-3" />
              </button>
            </div>
            <Image
              fill
              src="/imgs/child-2.jpg"
              alt="Mission video thumbnail"
              className="object-cover"
            />
          </motion.div>
        ) : (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <video
              key={MISSION_VIDEOS[videoIndex]}
              src={MISSION_VIDEOS[videoIndex]}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous video"
                onClick={handlePrev}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-black/70 hover:bg-black/90 text-white text-xs font-medium transition cursor-pointer"
              >
                <FaChevronLeft size={10} />
                Prev
              </button>
              <span className="px-2 py-1 rounded bg-black/70 text-white text-xs font-medium">
                {videoIndex + 1} / {MISSION_VIDEOS.length}
              </span>
              <button
                type="button"
                aria-label="Next video"
                onClick={handleNext}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-black/70 hover:bg-black/90 text-white text-xs font-medium transition cursor-pointer"
              >
                Next
                <FaChevronRight size={10} />
              </button>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setIsPlaying(false)}
                className="p-1.5 rounded bg-black/70 hover:bg-black/90 text-white transition cursor-pointer"
              >
                <FaTimes size={12} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
