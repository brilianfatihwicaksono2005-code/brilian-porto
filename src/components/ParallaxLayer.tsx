"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";
import { useIsDesktop } from "@/lib/use-media-query";

export default function ParallaxLayer({
  children,
  offset = 28,
  className,
  innerClassName,
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
  innerClassName?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const motionOn = useMotionEnabled();
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start end", "end start"],
  });

  const amplitude = motionOn ? Math.round(offset * (isDesktop ? 1 : 0.35)) : 0;
  const y = useTransform(scrollYProgress, [0, 1], [amplitude, -amplitude]);

  return (
    <div ref={outerRef} className={className}>
      <motion.div
        style={motionOn && amplitude !== 0 ? { y } : undefined}
        className={cn(motionOn && "will-change-transform", innerClassName)}
      >
        {children}
      </motion.div>
    </div>
  );
}
