"use client";

import type { MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import {
  CHAPTERS,
  scrollToChapter,
  useActiveChapter,
} from "@/lib/cosmic-scroll";
import { useMotionEnabled } from "@/lib/motion";

export default function BottomChapterRail() {
  const lenis = useLenis();
  const motionOn = useMotionEnabled();
  const active = useActiveChapter();

  function handleJump(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    scrollToChapter(lenis, motionOn, id);
  }

  return (
    <nav
      aria-label="Chapter rail"
      className="fixed bottom-4 left-1/2 z-[55] hidden -translate-x-1/2 [@media(min-width:1024px)_and_(min-height:640px)]:flex"
    >
      <ul className="flex items-center gap-1 rounded-[12px] border border-border-inverse bg-surface-charcoal/95 px-2 py-1.5 shadow-[0_14px_34px_rgb(23_22_20/0.22)]">
        {CHAPTERS.map((chapter) => {
          const isActive = active === chapter.id;

          return (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                onClick={(event) => handleJump(event, chapter.id)}
                aria-current={isActive ? "location" : undefined}
                data-no-magnetic
                className={cn(
                  "relative flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-xs transition-colors duration-[var(--dur-fast)]",
                  isActive
                    ? "text-ink-inverse"
                    : "text-ink-inverse-soft/75 hover:text-ink-inverse",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="bottom-chapter-pill"
                    className={cn("absolute inset-0 rounded-[8px]", chapter.colorClass)}
                    transition={
                      motionOn
                        ? { type: "spring", stiffness: 360, damping: 30 }
                        : { duration: 0 }
                    }
                  />
                ) : null}

                <span className="relative font-mono text-[10px] tabular-nums opacity-85">
                  {chapter.number}
                </span>
                <span className="relative font-medium">{chapter.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
