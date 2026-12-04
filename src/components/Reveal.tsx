"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { useMotionEnabled } from "@/lib/motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const SHUTTER_CLOSED = "inset(100% 0% 0% 0%)";
const SHUTTER_OPEN = "inset(0% 0% 0% 0%)";

export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const motionOn = useMotionEnabled();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  const open = !motionOn || isInView;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={false}
        animate={{
          clipPath: open ? SHUTTER_OPEN : SHUTTER_CLOSED,
          opacity: 1,
        }}
        transition={{
          duration: motionOn ? (open ? 0.8 : 0) : 0,
          ease: EASE,
          delay: motionOn ? delay : 0,
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}