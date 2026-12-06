"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";
import { useIsDesktop, useIsTabletUp } from "@/lib/use-media-query";

export default function ParallaxLayer({
  children,
  offset = 28,
  disableOnMobile = false,
  className,
  innerClassName,
}: {
  children: ReactNode;
  offset?: number;
  disableOnMobile?: boolean;
  className?: string;
  innerClassName?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const motionOn = useMotionEnabled();
  const isTabletUp = useIsTabletUp();
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start end", "end start"],
  });

  const multiplier = isDesktop ? 1 : isTabletUp || !disableOnMobile ? 0.35 : 0;
  const amplitude = motionOn ? Math.round(offset * multiplier) : 0;
  const y = useTransform(scrollYProgress, [0, 1], [amplitude, -amplitude]);

  const activeParallax = motionOn && amplitude !== 0;

  return (
    <div ref={outerRef} className={className}>
      <motion.div
        key={activeParallax ? "parallax-on" : "parallax-off"}
        style={activeParallax ? { y } : undefined}
        className={cn(activeParallax && "will-change-transform", innerClassName)}
      >
        {children}
      </motion.div>
    </div>
  );
}
