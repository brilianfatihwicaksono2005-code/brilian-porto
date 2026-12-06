"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export default function ScrollPopCard({
  children,
  index = 0,
  columns = 3,
  yOffset = 26,
  initialScale = 0.95,
  initialRotate = 0,
  amount = 0.14,
  once = false,
  className,
}: {
  children: ReactNode;
  index?: number;
  columns?: number;
  yOffset?: number;
  initialScale?: number;
  initialRotate?: number;
  amount?: number;
  once?: boolean;
  className?: string;
}) {
  const motionOn = useMotionEnabled();

  if (!motionOn) {
    return <div className={className}>{children}</div>;
  }

  const colIndex = columns > 1 ? index % columns : 0;
  const delay = Math.min(colIndex * 0.065, 0.22);

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: yOffset,
        scale: initialScale,
        rotate: initialRotate,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
      }}
      viewport={{ once, amount }}
      transition={{
        duration: 0.56,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
