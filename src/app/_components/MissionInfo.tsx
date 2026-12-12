"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { TbLineDashed } from "react-icons/tb";

type missionInfo = {
  digit: number;
  desc: string;
  style?: string;
};

function MissionInfo({ digit, desc, style }: missionInfo) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, digit, {
      duration: 1.8,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [isInView, count, digit]);

  return (
    <div
      ref={ref}
      className={`flex items-center justify-center flex-col -space-y-3 ${style ?? ""}`}
    >
      <motion.span className="text-6xl md:text-8xl font-bebas tracking-tight">
        {rounded}
      </motion.span>
      <TbLineDashed className="size-12" />
      <span className="font-medium font-caveat text-base">{desc}</span>
    </div>
  );
}

export default MissionInfo;
