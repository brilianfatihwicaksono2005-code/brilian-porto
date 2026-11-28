"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

const links = [
  { id: "about", label: "About", number: "01" },
  { id: "experience", label: "Experience", number: "02" },
  { id: "capabilities", label: "Capabilities", number: "03" },
  { id: "work", label: "Work", number: "04" },
  { id: "contact", label: "Contact", number: "05" },
] as const;

export default function Header() {
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<string>("");
  const [pastThreshold, setPastThreshold] = useState(false);
  const [scrollingUp, setScrollingUp] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const compact = pastThreshold && !scrollingUp && !expanded;

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const threshold = window.innerHeight * 0.55;

      setPastThreshold(y > threshold);

      if (Math.abs(y - lastY) > 4) {
        setScrollingUp(y < lastY);
      }

      lastY = y;
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  function handleClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();

    if (lenis && !reduceMotion) {
      lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      return;
    }

    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-obsidian-950/85 via-obsidian-950/40 to-transparent"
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
            className="size-1.5 shrink-0 rounded-full bg-mineral-500"
          />
          <span
            className={cn(
              "truncate text-sm tracking-[-0.01em] text-alabaster-100 transition-opacity duration-[var(--dur-base)] ease-[var(--ease-fluid)]",
              compact ? "opacity-40" : "opacity-100",
            )}
          >
            <span className="md:hidden">BFW</span>
            <span className="hidden md:inline">Brilian Fatih Wicaksono</span>
          </span>
          <span
            className={cn(
              "meta-label hidden shrink-0 transition-opacity duration-[var(--dur-base)] lg:inline",
              compact ? "opacity-0" : "opacity-100",
            )}
          >
            / Software Engineer
          </span>
        </a>

        <nav
          aria-label="Primary"
          onMouseEnter={() => setExpanded(true)}
          onMouseLeave={() => setExpanded(false)}
          onFocusCapture={() => setExpanded(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setExpanded(false);
            }
          }}
        >
          <ul
            className={cn(
              "flex items-center rounded-[8px] border border-line bg-obsidian-900/75 backdrop-blur-md transition-colors duration-[var(--dur-base)]",
              compact ? "gap-0 p-0.5" : "gap-0.5 p-1",
            )}
          >
            {links.map((link) => {
              const isActive = active === link.id;

              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => handleClick(event, link.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative flex items-center gap-1.5 rounded-[6px] px-2 py-1.5 transition-colors duration-[var(--dur-fast)]",
                      isActive
                        ? "text-alabaster-100"
                        : "text-alabaster-500 hover:text-alabaster-300",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute inset-0 rounded-[6px] bg-mineral-tint"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }
                        }
                      />
                    ) : null}

                    <span className="relative font-mono text-[10px] tabular-nums tracking-[0.08em]">
                      {link.number}
                    </span>

                    {!compact ? (
                      <span className="relative hidden text-[11px] tracking-[-0.01em] lg:inline">
                        {link.label}
                      </span>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
