"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useMotionEnabled } from "@/lib/motion";

export default function ScrollProgress() {
  const motionOn = useMotionEnabled();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-vermilion"
      style={{ scaleX: motionOn ? smoothProgress : scrollYProgress }}
    />
  );
}
