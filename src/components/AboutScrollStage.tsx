"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";
import { useIsDesktop } from "@/lib/use-media-query";

export default function AboutScrollStage({
  leftDeck,
  rightContent,
}: {
  leftDeck: ReactNode;
  rightContent: ReactNode;
}) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const mobileDeckRef = useRef<HTMLDivElement>(null);
  const motionOn = useMotionEnabled();
  const isDesktop = useIsDesktop();

  // Desktop sticky runway: big centered portrait -> shrinks & settles cleanly to home left slot
  const { scrollYProgress: desktopProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const desktopDeckScale = useTransform(
    desktopProgress,
    [0, 0.68, 1],
    [1.28, 1, 1],
  );
  const desktopDeckX = useTransform(
    desktopProgress,
    [0, 0.68, 1],
    ["56%", "0%", "0%"],
  );
  const desktopDeckY = useTransform(
    desktopProgress,
    [0, 0.68, 1],
    ["-10px", "0px", "0px"],
  );
  const desktopDeckRotate = useTransform(
    desktopProgress,
    [0, 0.56, 1],
    [-1.5, 0, 0],
  );

  const rightOpacity = useTransform(
    desktopProgress,
    [0, 0.28, 0.68, 1],
    [0, 0.08, 1, 1],
  );
  const rightY = useTransform(desktopProgress, [0.24, 0.68, 1], [32, 0, 0]);

  // Mobile fallback: scales down smoothly into home position without pinning
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileDeckRef,
    offset: ["start 0.92", "center 0.52"],
  });
  const mobileDeckScale = useTransform(mobileProgress, [0, 1], [1.1, 1]);

  const useDesktopStage = motionOn && isDesktop;

  if (!motionOn) {
    return (
      <div className="container-shell section-y">
        <div className="grid grid-cols-1 items-center gap-y-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:gap-x-[4vw]">
          <div className="flex justify-center lg:justify-start">{leftDeck}</div>
          <div>{rightContent}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={runwayRef}
      className={cn(useDesktopStage && "lg:h-[285vh]")}
    >
      <div
        className={cn(
          "container-shell section-y",
          useDesktopStage &&
            "lg:sticky lg:top-[var(--spacing-header)] lg:flex lg:h-[calc(100dvh_-_var(--spacing-header))] lg:items-center lg:py-8",
        )}
      >
        <div className="grid w-full grid-cols-1 items-center gap-y-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:gap-x-[4vw]">
          <div
            ref={mobileDeckRef}
            className="relative z-10 flex justify-center lg:justify-start"
          >
            <motion.div
              style={
                useDesktopStage
                  ? {
                      scale: desktopDeckScale,
                      x: desktopDeckX,
                      y: desktopDeckY,
                      rotate: desktopDeckRotate,
                    }
                  : { scale: mobileDeckScale }
              }
              className="flex w-full justify-center will-change-transform lg:justify-start"
            >
              {leftDeck}
            </motion.div>
          </div>

          <motion.div
            style={
              useDesktopStage
                ? { opacity: rightOpacity, y: rightY }
                : undefined
            }
            className={cn(useDesktopStage && "will-change-transform")}
          >
            {rightContent}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
