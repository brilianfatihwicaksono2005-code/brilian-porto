"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, FileText, Sparkles } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";
import { useIsDesktop } from "@/lib/use-media-query";
import MagneticCTA from "./MagneticCTA";

const telemetry = [
  {
    label: "Institution",
    value: "UGM · D-IV TRPL",
    accent: "text-ink-primary",
    noTranslate: true,
  },
  {
    label: "Academic GPA",
    value: "3.70 / 4.00",
    accent: "text-forest",
    noTranslate: true,
  },
  {
    label: "Base",
    value: "Demak / Yogyakarta, ID",
    accent: "text-ink-primary",
    noTranslate: true,
  },
  {
    label: "Focus",
    value: "Full-Stack & UI/UX",
    accent: "text-cobalt",
    noTranslate: true,
  },
];

const ROLES = [
  "FULLSTACK DEVELOPER",
  "UI/UX DESIGNER",
  "MOBILE ENGINEER",
  "IOT SYSTEMS",
  "GAME ENVIRONMENT",
];

const EASE = [0.16, 1, 0.3, 1] as const;

function LiveWibClock() {
  const [time, setTime] = useState<string>("--:-- WIB");

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setTime(`${formatted} WIB`);
      } catch {
        setTime("GMT+7 WIB");
      }
    };

    format();
    const timer = window.setInterval(format, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span translate="no" className="meta-label notranslate text-ink-secondary">
      {time}
    </span>
  );
}

export default function Hero() {
  const motionOn = useMotionEnabled();
  const isDesktop = useIsDesktop();
  const heroRef = useRef<HTMLElement>(null);
  const [detailsReady, setDetailsReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = latest >= 0.2;
    setDetailsReady((prev) => (prev === next ? prev : next));
  });

  // Giant Name Stage: longer, unhurried scroll -> glides smoothly back to normal left layout
  const nameScale = useTransform(
    scrollYProgress,
    [0, 0.62, 0.88, 1],
    [isDesktop ? 1.16 : 1.05, 1, 1, 0.94],
  );
  const nameX = useTransform(
    scrollYProgress,
    [0, 0.62, 1],
    [isDesktop ? "6%" : "0%", "0%", "0%"],
  );
  const nameY = useTransform(
    scrollYProgress,
    [0, 0.62, 0.88, 1],
    [isDesktop ? "12dvh" : "9dvh", "0dvh", "0dvh", "-3dvh"],
  );

  // Subtle horizontal split only on final exit to About
  const line1X = useTransform(scrollYProgress, [0, 0.86, 1], [0, 0, -48]);
  const line2X = useTransform(scrollYProgress, [0, 0.86, 1], [0, 0, 48]);

  // Supporting UI emerges cleanly as the giant name settles home
  const topMetaOpacity = useTransform(scrollYProgress, [0.22, 0.56], [0, 1]);
  const topMetaY = useTransform(scrollYProgress, [0.22, 0.56], [-14, 0]);

  const bottomOpacity = useTransform(scrollYProgress, [0.28, 0.62], [0, 1]);
  const bottomY = useTransform(scrollYProgress, [0.28, 0.62, 1], [32, 0, -18]);
  const telemetryY = useTransform(
    scrollYProgress,
    [0.3, 0.64, 1],
    [44, 0, -34],
  );

  const marqueeOpacity = useTransform(scrollYProgress, [0.36, 0.66], [0, 1]);
  const marqueeY = useTransform(scrollYProgress, [0.36, 0.66], [24, 0]);

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  const heroExitScale = useTransform(
    scrollYProgress,
    [0, 0.88, 1],
    [1, 1, 0.93],
  );
  const heroExitOpacity = useTransform(
    scrollYProgress,
    [0, 0.88, 1],
    [1, 1, 0.25],
  );

  const interactiveDetails = !motionOn || detailsReady;

  return (
    <section
      id="top"
      ref={heroRef}
      className={cn(
        "relative overflow-x-clip",
        motionOn ? (isDesktop ? "h-[300vh]" : "h-[220vh]") : "min-h-dvh",
      )}
    >
      <motion.div
        style={
          motionOn
            ? { scale: heroExitScale, opacity: heroExitOpacity }
            : undefined
        }
        className={cn(
          "flex min-h-dvh origin-center flex-col justify-between pt-[var(--spacing-header)] will-change-transform",
          motionOn && "sticky top-0 h-dvh",
        )}
      >
        <div className="container-shell relative flex flex-1 flex-col justify-between gap-6 pb-8 pt-6 sm:pt-8">
          {/* Top Meta Bar */}
          <motion.div
            style={
              motionOn ? { opacity: topMetaOpacity, y: topMetaY } : undefined
            }
            className={cn(
              "flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-4 will-change-transform",
              !interactiveDetails && "pointer-events-none",
            )}
          >
            <div className="flex flex-wrap items-center gap-4">
              <span className="meta-label font-semibold text-vermilion">
                CHAPTER .01 {"//"} INTRO
              </span>
              <LiveWibClock />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-surface-paper px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="size-2 animate-pulse rounded-full bg-forest"
              />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-primary">
                OPEN FOR WORK — 2026
              </span>
            </div>
          </motion.div>

          {/* Giant Full-Width Kinetic Typography */}
          <motion.div
            style={
              motionOn
                ? { scale: nameScale, x: nameX, y: nameY }
                : undefined
            }
            className="my-auto origin-left py-2 will-change-transform"
          >
            <h1 className="sr-only">
              <span translate="no" className="notranslate">
                Brilian Fatih Wicaksono
              </span>{" "}
              — Full-Stack Developer &amp; UI/UX Designer
            </h1>

            <div aria-hidden="true" className="space-y-1 sm:space-y-2">
              <div className="overflow-hidden">
                <motion.p
                  translate="no"
                  initial={motionOn ? { y: "100%", opacity: 0 } : false}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.75, ease: EASE }}
                  style={motionOn ? { x: line1X } : undefined}
                  className="notranslate text-[clamp(3.25rem,12.5vw,9.5rem)] font-bold leading-[0.9] tracking-[-0.04em] text-ink-primary will-change-transform"
                >
                  BRILIAN
                </motion.p>
              </div>

              <div className="overflow-hidden">
                <motion.p
                  translate="no"
                  initial={motionOn ? { y: "100%", opacity: 0 } : false}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
                  style={motionOn ? { x: line2X } : undefined}
                  className="notranslate text-[clamp(2.35rem,8.4vw,6.85rem)] font-bold leading-[0.94] tracking-[-0.04em] text-vermilion will-change-transform"
                >
                  FATIH WICAKSONO
                </motion.p>
              </div>
            </div>

            {motionOn ? (
              <motion.p
                style={{ opacity: scrollCueOpacity }}
                aria-hidden="true"
                className="meta-label pointer-events-none mt-5 inline-flex items-center gap-2 text-ink-secondary"
              >
                <ArrowDown size={13} strokeWidth={1.75} className="text-vermilion" />
                <span>Scroll to reveal profile &amp; 3D cosmos</span>
              </motion.p>
            ) : null}
          </motion.div>

          {/* Balanced Bottom Grid */}
          <div
            className={cn(
              "grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-x-[3.5vw]",
              !interactiveDetails && "pointer-events-none",
            )}
          >
            <motion.div
              style={
                motionOn ? { opacity: bottomOpacity, y: bottomY } : undefined
              }
              className="will-change-transform md:col-span-7"
            >
              <p className="max-w-[54ch] text-base leading-[1.65] text-ink-secondary sm:text-lg">
                Software Engineering Technology student at{" "}
                <span translate="no" className="notranslate">
                  Universitas Gadjah Mada
                </span>{" "}
                building clean, production-grade full-stack web apps,{" "}
                <span translate="no" className="notranslate">
                  Flutter
                </span>{" "}
                mobile interfaces,{" "}
                <span translate="no" className="notranslate">
                  IoT
                </span>{" "}
                monitoring pipelines, and desktop systems.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticCTA>
                  <a
                    href="#work"
                    tabIndex={interactiveDetails ? undefined : -1}
                    className="group inline-flex h-12 items-center gap-2 rounded-[8px] bg-ink-primary px-6 text-sm font-semibold text-ink-inverse transition-[transform,background-color] duration-[var(--dur-fast)] hover:-translate-y-0.5 hover:bg-vermilion"
                  >
                    Explore Selected Works
                    <ArrowUpRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.75}
                      className="transition-transform duration-[var(--dur-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </MagneticCTA>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={interactiveDetails ? undefined : -1}
                  className="editorial-card inline-flex h-12 items-center gap-2 rounded-[8px] px-5 text-sm font-semibold text-ink-primary transition-colors duration-[var(--dur-fast)] hover:border-border-strong hover:bg-surface-paper"
                >
                  <FileText aria-hidden="true" size={16} strokeWidth={1.75} />
                  See My Resume
                </a>
              </div>
            </motion.div>

            <motion.aside
              style={
                motionOn ? { opacity: bottomOpacity, y: telemetryY } : undefined
              }
              aria-label="Quick Profile Telemetry"
              className="editorial-card rounded-[10px] p-5 will-change-transform md:col-span-5"
            >
              <div className="mb-3 flex items-center justify-between border-b border-border-hairline pb-2.5">
                <span className="meta-label text-ink-secondary">
                  QUICK PROFILE TELEMETRY
                </span>
                <span
                  translate="no"
                  className="notranslate font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-forest"
                >
                  LIVE
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-4">
                {telemetry.map((item) => (
                  <div key={item.label}>
                    <dt className="meta-label text-[10px] text-ink-muted">
                      {item.label}
                    </dt>
                    <dd
                      translate={item.noTranslate ? "no" : undefined}
                      className={`mt-1 text-sm font-semibold tracking-[-0.01em] ${item.noTranslate ? "notranslate " : ""}${item.accent}`}
                    >
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.aside>
          </div>
        </div>

        {/* Hero Closing — Infinite Kinetic Marquee Ribbon */}
        <motion.div
          translate="no"
          style={
            motionOn ? { opacity: marqueeOpacity, y: marqueeY } : undefined
          }
          className="notranslate relative w-full overflow-hidden border-y border-ink-primary bg-surface-charcoal py-3 text-ink-inverse will-change-transform"
        >
          <div className="group flex overflow-hidden [--duration:26s] [--gap:2rem] [gap:var(--gap)]">
            {[0, 1, 2].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup > 0}
                className="animate-marquee flex shrink-0 items-center [gap:var(--gap)]"
              >
                {ROLES.map((role) => (
                  <span
                    key={`${dup}-${role}`}
                    className="inline-flex items-center gap-4 whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-inverse sm:text-sm"
                  >
                    <span>{role}</span>
                    <Sparkles
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.75}
                      className="text-vermilion"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
