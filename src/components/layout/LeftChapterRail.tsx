"use client";

import type { MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/cn";
import {
  CHAPTERS,
  scrollToChapter,
  useActiveChapter,
} from "@/lib/cosmic-scroll";
import { useMotionEnabled } from "@/lib/motion";

export default function LeftChapterRail() {
  const lenis = useLenis();
  const motionOn = useMotionEnabled();
  const active = useActiveChapter();

  function handleJump(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    scrollToChapter(lenis, motionOn, id);
  }

  return (
    <nav
      aria-label="Vertical chapter navigation"
      className="pointer-events-none fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block 2xl:left-6"
    >
      <ul className="flex flex-col gap-1">
        {CHAPTERS.map((chapter) => {
          const isActive = active === chapter.id;

          return (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                onClick={(event) => handleJump(event, chapter.id)}
                aria-current={isActive ? "location" : undefined}
                aria-label={`${chapter.number} ${chapter.label}`}
                data-no-magnetic
                className="pointer-events-auto group inline-flex items-center gap-3 py-1.5 pr-2"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-[1.5px] w-7 origin-left rounded-full transition-[transform,background-color] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] 2xl:w-10",
                    isActive
                      ? cn(chapter.colorClass, "scale-x-100")
                      : "scale-x-[0.4] bg-ink-primary/35 group-hover:scale-x-[0.72] group-hover:bg-ink-primary/75",
                  )}
                />

                <span
                  className={cn(
                    "whitespace-nowrap rounded-[5px] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] tabular-nums transition-[opacity,transform] duration-[var(--dur-base)] ease-[var(--ease-out-expo)]",
                    isActive
                      ? "pointer-events-none -translate-x-2 border border-border-hairline bg-surface-paper/95 text-ink-primary opacity-0 shadow-xs group-hover:translate-x-0 group-hover:opacity-100 min-[1540px]:pointer-events-auto min-[1540px]:translate-x-0 min-[1540px]:opacity-100"
                      : "pointer-events-none -translate-x-2 border border-border-hairline bg-surface-paper/90 text-ink-secondary opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                  )}
                >
                  <span
                    className={cn(
                      "mr-1.5",
                      isActive ? chapter.textColorClass : "text-ink-muted",
                    )}
                  >
                    {chapter.number}
                  </span>
                  {chapter.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
