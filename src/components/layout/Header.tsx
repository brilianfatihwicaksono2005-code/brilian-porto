"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function handleClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    setMenuOpen(false);
    scrollToChapter(lenis, motionOn, id);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-canvas-base via-canvas-base/75 to-transparent"
      />

      <div className="container-shell relative flex h-[var(--spacing-header)] items-center justify-between gap-2 sm:gap-3">
        <a
          href="#top"
          onClick={(event) => handleClick(event, "top")}
          className="group flex min-w-0 items-center gap-2 sm:gap-2.5"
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

        {/* Inline Chapter Pill Nav on lg+ (>= 1024px) so tablets never overflow */}
        <nav aria-label="Primary" className="hidden lg:block">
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
                      "relative flex items-center gap-1.5 rounded-[7px] px-2 py-1.5 text-xs transition-colors duration-[var(--dur-fast)] xl:px-2.5",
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

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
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
            className="group inline-flex shrink-0 items-center gap-1 rounded-[8px] bg-vermilion px-3 py-2 text-xs font-semibold text-ink-inverse transition-transform duration-[var(--dur-fast)] hover:-translate-y-0.5 sm:gap-1.5 sm:px-3.5"
          >
            <span className="min-[380px]:hidden">Talk</span>
            <span className="hidden min-[380px]:inline">Let&apos;s Talk</span>
            <ArrowUpRight
              aria-hidden="true"
              size={14}
              strokeWidth={1.75}
              className="transition-transform duration-[var(--dur-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-chapter-menu"
            aria-label={menuOpen ? "Close chapter menu" : "Open chapter menu"}
            className="editorial-card inline-flex size-9 shrink-0 items-center justify-center rounded-[8px] text-ink-primary transition-colors duration-[var(--dur-fast)] hover:border-border-strong lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" size={16} strokeWidth={1.75} />
            ) : (
              <Menu aria-hidden="true" size={16} strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-chapter-menu"
            initial={motionOn ? { opacity: 0, y: -10 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motionOn ? { opacity: 0, y: -8 } : undefined}
            transition={{ duration: motionOn ? 0.2 : 0 }}
            className="container-shell relative pb-3 lg:hidden"
          >
            <nav
              aria-label="Mobile and tablet chapters"
              className="rounded-[12px] border border-border-strong bg-surface-paper/98 p-3 shadow-[0_24px_48px_-12px_rgb(23_22_20/0.2)] backdrop-blur-md"
            >
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {CHAPTERS.map((chapter) => {
                  const isActive = active === chapter.id;
                  return (
                    <li key={chapter.id}>
                      <a
                        href={`#${chapter.id}`}
                        onClick={(event) => handleClick(event, chapter.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "flex items-center gap-2 rounded-[8px] border px-3 py-2.5 text-xs font-medium transition-colors",
                          isActive
                            ? cn(chapter.colorClass, "border-transparent text-ink-inverse")
                            : "border-border-hairline bg-canvas-base/60 text-ink-primary hover:bg-surface-stone",
                        )}
                      >
                        <span
                          className={cn(
                            "font-mono text-[10px] tabular-nums",
                            isActive ? "text-ink-inverse-soft" : "text-ink-muted",
                          )}
                        >
                          {chapter.number}
                        </span>
                        <span className="truncate">{chapter.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
