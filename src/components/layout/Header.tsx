"use client";

import type { MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import {
  CHAPTERS,
  scrollToChapter,
  useActiveChapter,
} from "@/lib/cosmic-scroll";
import { useMotion } from "@/lib/motion";

export { CHAPTERS };

export default function Header() {
  const lenis = useLenis();
  const { motionOn, toggle } = useMotion();
  const active = useActiveChapter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    scrollToChapter(lenis, motionOn, id);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-canvas-base via-canvas-base/75 to-transparent"
      />

      <div className="container-shell relative flex h-[var(--spacing-header)] items-center justify-between gap-3">
        <a
          href="#top"
          onClick={(event) => handleClick(event, "top")}
          className="group flex min-w-0 items-center gap-2.5"
          aria-label="Brilian Fatih Wicaksono — back to top"
        >
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-vermilion"
          />
          <span
            translate="no"
            className="notranslate truncate text-sm font-semibold tracking-[-0.02em] text-ink-primary"
          >
            BRILIAN F.
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="editorial-card flex items-center gap-0.5 rounded-[10px] p-1">
            {CHAPTERS.map((chapter) => {
              const isActive = active === chapter.id;

              return (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    onClick={(event) => handleClick(event, chapter.id)}
                    aria-current={isActive ? "location" : undefined}
                    data-no-magnetic
                    className={cn(
                      "relative flex items-center gap-1.5 rounded-[7px] px-2.5 py-1.5 text-xs transition-colors duration-[var(--dur-fast)]",
                      isActive
                        ? "text-ink-inverse"
                        : "text-ink-secondary hover:text-ink-primary",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="header-active-pill"
                        className="absolute inset-0 rounded-[7px] bg-ink-primary"
                        transition={
                          motionOn
                            ? { type: "spring", stiffness: 380, damping: 32 }
                            : { duration: 0 }
                        }
                      />
                    ) : null}

                    <span className="relative font-mono text-[10px] tabular-nums opacity-75">
                      {chapter.number}
                    </span>
                    <span className="relative font-medium">{chapter.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={motionOn}
            aria-label={`Motion is ${motionOn ? "on" : "off"}. Activate to turn it ${motionOn ? "off" : "on"}.`}
            translate="no"
            className="editorial-card meta-label notranslate shrink-0 rounded-[8px] px-2.5 py-2 text-[10px] tracking-[0.1em] text-ink-primary transition-colors duration-[var(--dur-fast)] hover:border-border-strong"
          >
            <span className="sm:hidden">[M:{motionOn ? "ON" : "OFF"}]</span>
            <span className="hidden sm:inline">
              [MOTION: {motionOn ? "ON" : "OFF"}]
            </span>
          </button>

          <a
            href="#contact"
            onClick={(event) => handleClick(event, "contact")}
            className="group inline-flex items-center gap-1.5 rounded-[8px] bg-vermilion px-3.5 py-2 text-xs font-semibold text-ink-inverse transition-transform duration-[var(--dur-fast)] hover:-translate-y-0.5"
          >
            Let&apos;s Talk
            <ArrowUpRight
              aria-hidden="true"
              size={14}
              strokeWidth={1.75}
              className="transition-transform duration-[var(--dur-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </header>
  );
}
