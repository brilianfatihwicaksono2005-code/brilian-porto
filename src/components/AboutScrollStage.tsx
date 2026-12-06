"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";
import { useIsPinnedDesktop } from "@/lib/use-media-query";

const AboutDeckScrollContext = createContext<MotionValue<number> | null>(null);

export function useAboutDeckScroll() {
  return useContext(AboutDeckScrollContext);
}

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
  const isPinnedDesktop = useIsPinnedDesktop();

  // Desktop sticky runway: big centered portrait docks to left (0..0.46),
  // then holds pinned while scroll flips through deck cards 02 and 03 (0.48..1).
  const { scrollYProgress: desktopProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const desktopDeckScale = useTransform(
    desktopProgress,
    [0, 0.46, 1],
    [1.24, 1, 1],
  );
  const desktopDeckX = useTransform(
    desktopProgress,
    [0, 0.46, 1],
    ["54%", "0%", "0%"],
  );
  const desktopDeckY = useTransform(
    desktopProgress,
    [0, 0.46, 1],
    ["-10px", "0px", "0px"],
  );
  const desktopDeckRotate = useTransform(
    desktopProgress,
    [0, 0.38, 1],
    [-1.5, 0, 0],
  );

  const rightOpacity = useTransform(
    desktopProgress,
    [0, 0.16, 0.46, 1],
    [0, 0.08, 1, 1],
  );
  const rightY = useTransform(desktopProgress, [0.14, 0.46, 1], [32, 0, 0]);

  // Mobile, tablet & compact-height fallback: scales cleanly and flips across travel
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileDeckRef,
    offset: ["start 0.92", "center 0.52"],
  });
  const { scrollYProgress: mobileFlipProgress } = useScroll({
    target: mobileDeckRef,
    offset: ["start 0.82", "end 0.12"],
  });
  const mobileDeckScale = useTransform(mobileProgress, [0, 1], [1.06, 1]);

  const useDesktopStage = motionOn && isPinnedDesktop;
  const activeDeckProgress = useDesktopStage
    ? desktopProgress
    : mobileFlipProgress;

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
    <AboutDeckScrollContext.Provider value={activeDeckProgress}>
      <div
        ref={runwayRef}
        className={cn(useDesktopStage && "h-[350vh]")}
      >
        <div
          className={cn(
            "container-shell section-y",
            useDesktopStage &&
              "sticky top-[var(--spacing-header)] flex h-[calc(100dvh_-_var(--spacing-header))] items-center py-6 pb-14 xl:py-8 xl:pb-16",
          )}
        >
          <div className="grid w-full grid-cols-1 items-center gap-y-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:gap-x-[4vw]">
            <div
              ref={mobileDeckRef}
              className="relative z-10 flex justify-center lg:justify-start"
            >
              <motion.div
                key={useDesktopStage ? "pinned-deck" : "flow-deck"}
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
              key={useDesktopStage ? "pinned-about" : "flow-about"}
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
    </AboutDeckScrollContext.Provider>
  );
}
