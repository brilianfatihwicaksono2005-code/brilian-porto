"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ExternalLink,
  Github,
  Play,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";
import type { Project } from "@/lib/projects";
import { useFinePointer, useIsPinnedDesktop } from "@/lib/use-media-query";
import { ProjectCard, ProjectLink } from "./ProjectCard";
import ProjectPreviewVideo from "./ProjectPreviewVideo";

export default function FeaturedProjectStage({
  project,
  sectionHeader,
  onOpen,
}: {
  project: Project;
  sectionHeader: ReactNode;
  onOpen: () => void;
}) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const motionOn = useMotionEnabled();
  const isPinnedDesktop = useIsPinnedDesktop();
  const finePointer = useFinePointer();
  const [detailsReady, setDetailsReady] = useState(false);

  const useDesktopStage = motionOn && isPinnedDesktop;
  const tiltEnabled = useDesktopStage && finePointer;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = latest >= 0.36;
    setDetailsReady((prev) => (prev === next ? prev : next));
  });

  // Big Video Spotlight (0.0) -> Settles cleanly into Left Card Pane (0.66 -> 1.0)
  const videoScale = useTransform(scrollYProgress, [0, 0.66, 1], [1.12, 1, 1]);
  const videoX = useTransform(
    scrollYProgress,
    [0, 0.66, 1],
    ["35%", "0%", "0%"],
  );
  const videoY = useTransform(
    scrollYProgress,
    [0, 0.66, 1],
    ["-8dvh", "0dvh", "0dvh"],
  );

  // Opening Giant Project Name beneath video fades seamlessly as full card emerges
  const introTitleOpacity = useTransform(
    scrollYProgress,
    [0, 0.32, 0.52],
    [1, 1, 0],
  );
  const introTitleY = useTransform(
    scrollYProgress,
    [0, 0.32, 0.52],
    [0, 0, -18],
  );
  const introTitleScale = useTransform(
    scrollYProgress,
    [0, 0.32, 0.52],
    [1, 1, 0.94],
  );

  // Section header, paper card frame, and right info pane glide into resting position
  const headerOpacity = useTransform(scrollYProgress, [0.28, 0.62], [0, 1]);
  const headerY = useTransform(scrollYProgress, [0.28, 0.62], [-22, 0]);

  const surfaceOpacity = useTransform(scrollYProgress, [0.36, 0.66], [0, 1]);
  const rightOpacity = useTransform(scrollYProgress, [0.36, 0.66], [0, 1]);
  const rightX = useTransform(scrollYProgress, [0.36, 0.66], [28, 0]);

  // Subtle hover tilt when card is settled
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const springTiltX = useSpring(rawTiltX, {
    stiffness: 260,
    damping: 24,
    mass: 0.4,
  });
  const springTiltY = useSpring(rawTiltY, {
    stiffness: 260,
    damping: 24,
    mass: 0.4,
  });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!tiltEnabled || !detailsReady || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    rawTiltY.set(nx * 1.8);
    rawTiltX.set(-ny * 1.8);
  }

  function resetTilt() {
    rawTiltX.set(0);
    rawTiltY.set(0);
  }

  // Mobile or Motion OFF renders responsive standalone card flow safely without vertical clipping
  if (!useDesktopStage) {
    return (
      <div className="container-shell pt-[clamp(4.5rem,8.5vw,8.5rem)] pb-5">
        {sectionHeader}
        <div id="project-0" className="mt-10 scroll-mt-24 md:mt-14">
          <ProjectCard
            project={project}
            index={0}
            featured
            onOpen={onOpen}
          />
        </div>
      </div>
    );
  }

  return (
    <div ref={runwayRef} className="relative h-[290vh]">
      <div className="container-shell sticky top-[var(--spacing-header)] flex h-[calc(100dvh_-_var(--spacing-header))] flex-col justify-center py-4 pb-14 xl:py-6 xl:pb-16">
        <motion.div
          style={{ opacity: headerOpacity, y: headerY }}
          className={cn(
            "will-change-transform",
            !detailsReady && "pointer-events-none",
          )}
        >
          {sectionHeader}
        </motion.div>

        <div id="project-0" className="relative mt-4 scroll-mt-24 xl:mt-7">
          <motion.div
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-label={`View details for ${project.title}`}
            data-cursor={project.videoSrc ? "PLAY" : "VIEW"}
            onClick={onOpen}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpen();
              }
            }}
            style={{
              rotateX: springTiltX,
              rotateY: springTiltY,
              transformPerspective: 1200,
            }}
            className="group relative cursor-pointer rounded-[12px] will-change-transform"
          >
            {/* Editorial Paper Card Surface reveals cleanly as video glides left */}
            <motion.article
              style={{ opacity: surfaceOpacity }}
              aria-hidden="true"
              className="editorial-card pointer-events-none absolute inset-0 rounded-[12px] transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:border-border-strong group-hover:shadow-[0_20px_48px_-14px_rgb(23_22_20/0.14)]"
            />

            <div className="relative grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] overflow-visible rounded-[12px]">
              {/* Left Frame: Starts Big & Centered -> Shrinks cleanly into Left Half */}
              <motion.div
                style={{
                  scale: videoScale,
                  x: videoX,
                  y: videoY,
                }}
                className="relative z-20 will-change-transform"
              >
                <div className="relative overflow-hidden rounded-[12px] bg-surface-stone/85 p-4 shadow-[0_24px_56px_-18px_rgb(23_22_20/0.18)] sm:p-5 lg:rounded-r-none lg:border-r lg:border-border-hairline lg:shadow-none">
                  <div className="relative aspect-[16/10]">
                    <div className="flex h-full flex-col overflow-hidden rounded-[8px] border border-border-hairline bg-surface-charcoal shadow-sm">
                      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-border-hairline bg-surface-paper px-3 py-2">
                        <div className="flex min-w-0 flex-1 items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="size-2 shrink-0 rounded-full bg-vermilion"
                          />
                          <span
                            aria-hidden="true"
                            className="size-2 shrink-0 rounded-full bg-ochre"
                          />
                          <span
                            aria-hidden="true"
                            className="size-2 shrink-0 rounded-full bg-forest"
                          />
                          <span
                            translate="no"
                            className="notranslate ml-2 truncate font-mono text-[10px] tracking-[0.08em] text-ink-secondary"
                          >
                            {project.category
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, "-")}
                            .app
                          </span>
                        </div>

                        {project.semester ? (
                          <span
                            translate="no"
                            className="notranslate shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-cobalt"
                          >
                            {project.semester}
                          </span>
                        ) : null}
                      </div>

                      <div className="relative flex-1 overflow-hidden">
                        <div className="h-full w-full transition-transform duration-[700ms] ease-[var(--ease-out-expo)] will-change-transform group-hover:scale-[1.07]">
                          {project.videoSrc ? (
                            <ProjectPreviewVideo
                              src={project.videoSrc}
                              className="absolute inset-0 bg-surface-charcoal"
                            />
                          ) : project.poster ? (
                            <Image
                              src={project.poster}
                              alt={project.title}
                              fill
                              sizes="60vw"
                              quality={100}
                              unoptimized
                              className="object-cover"
                            />
                          ) : null}
                        </div>

                        {project.videoSrc ? (
                          <span
                            translate="no"
                            className="meta-label notranslate absolute left-2.5 top-2.5 z-10 inline-flex items-center gap-1.5 rounded-[6px] bg-vermilion px-2.5 py-1 text-[10px] font-semibold text-ink-inverse shadow-xs"
                          >
                            <Play aria-hidden="true" size={10} strokeWidth={2} />
                            VIDEO DEMO
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Details Column */}
              <motion.div
                style={{ opacity: rightOpacity, x: rightX }}
                className={cn(
                  "relative z-10 flex flex-col p-5 will-change-transform xl:p-7",
                  !detailsReady && "pointer-events-none",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="meta-label font-semibold text-plum">
                    01 / {project.category}
                  </span>
                  <span className="meta-label text-ink-muted">
                    {project.year}
                  </span>
                </div>

                <h3
                  translate="no"
                  className="notranslate mt-2.5 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink-primary transition-colors duration-[var(--dur-fast)] group-hover:text-vermilion xl:mt-3 xl:text-2xl"
                >
                  {project.title}
                </h3>

                <p
                  translate="no"
                  className="meta-label notranslate mt-1 font-semibold text-cobalt xl:mt-1.5"
                >
                  {project.role}
                </p>

                <p className="mt-3 max-w-[58ch] text-sm leading-[1.6] text-ink-secondary xl:mt-4 xl:leading-[1.65]">
                  {project.description}
                </p>

                <ul className="mt-3.5 space-y-1.5 xl:mt-5 xl:space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary xl:text-sm"
                    >
                      <Check
                        aria-hidden="true"
                        size={14}
                        strokeWidth={1.75}
                        className="mt-0.5 shrink-0 text-forest"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <ul
                  translate="no"
                  className="notranslate mt-4 flex flex-wrap gap-1.5 xl:mt-5"
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-[6px] border border-border-hairline bg-canvas-base px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-ink-primary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 xl:pt-6">
                  {project.demo ? (
                    <ProjectLink
                      href={project.demo}
                      label="Live demo"
                      icon={ExternalLink}
                    />
                  ) : null}
                  {project.repo ? (
                    <ProjectLink
                      href={project.repo}
                      label="Source"
                      icon={Github}
                    />
                  ) : null}
                  {project.figma ? (
                    <ProjectLink
                      href={project.figma}
                      label="Figma"
                      icon={ExternalLink}
                    />
                  ) : null}

                  <span
                    aria-hidden="true"
                    className="ml-auto inline-flex size-8 items-center justify-center rounded-[7px] border border-border-hairline bg-surface-stone/75 text-ink-primary transition-[transform,border-color,background-color,color] duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-ink-primary group-hover:bg-ink-primary group-hover:text-ink-inverse"
                  >
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Opening Spotlight Title directly underneath Giant Video */}
        <motion.div
          style={{
            opacity: introTitleOpacity,
            y: introTitleY,
            scale: introTitleScale,
          }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-14 z-20 flex flex-col items-center px-6 text-center will-change-transform xl:bottom-16"
        >
          <span className="meta-label font-semibold text-vermilion">
            01 {"//"} FEATURED SYSTEM
          </span>
          <p
            translate="no"
            className="notranslate mt-1.5 max-w-[30ch] text-balance text-[clamp(1.35rem,2.4vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink-primary"
          >
            {project.title}
          </p>
          <p className="meta-label mt-2.5 inline-flex items-center gap-2 text-ink-secondary">
            <ArrowDown size={13} strokeWidth={1.75} className="text-vermilion" />
            <span>Scroll to dock project details</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
