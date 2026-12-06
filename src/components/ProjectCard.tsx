"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Github,
  Play,
  type LucideIcon,
} from "lucide-react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";
import type { Project } from "@/lib/projects";
import PointerSheenCard from "./PointerSheenCard";
import ProjectPreviewVideo from "./ProjectPreviewVideo";

const EASE = [0.16, 1, 0.3, 1] as const;
const SHUTTER_CLOSED = "inset(100% 0% 0% 0%)";
const SHUTTER_OPEN = "inset(0% 0% 0% 0%)";

const POSTER_SURFACES = [
  "bg-surface-charcoal text-ink-inverse",
  "bg-plum text-ink-inverse",
  "bg-cobalt text-ink-inverse",
  "bg-surface-charcoal text-ink-inverse",
  "bg-forest text-ink-inverse",
  "bg-ochre text-ink-inverse",
  "bg-vermilion text-ink-inverse",
];

function ProjectLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => event.stopPropagation()}
      className="group/link inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors duration-[var(--dur-fast)] hover:text-vermilion"
    >
      <Icon aria-hidden="true" size={14} strokeWidth={1.75} />
      <span className="relative">
        {label}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-vermilion transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover/link:scale-x-100" />
      </span>
    </a>
  );
}

export function ProjectCard({
  project,
  index,
  featured = false,
  onOpen,
  className,
}: {
  project: Project;
  index: number;
  featured?: boolean;
  onOpen?: () => void;
  className?: string;
}) {
  const number = String(index + 1).padStart(2, "0");
  const motionOn = useMotionEnabled();
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, {
    once: false,
    amount: featured ? 0.08 : 0.14,
  });
  const mediaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ["start end", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  const shutterOpen = !motionOn || inView;
  const posterClass = POSTER_SURFACES[index % POSTER_SURFACES.length];

  return (
    <motion.div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`View details for ${project.title}`}
      data-cursor={project.videoSrc ? "PLAY" : "VIEW"}
      onClick={() => onOpen?.()}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen?.();
        }
      }}
      whileHover={
        motionOn
          ? { y: -4, transition: { duration: 0.28, ease: EASE } }
          : undefined
      }
      whileTap={
        motionOn
          ? { scale: 0.99, transition: { duration: 0.12, ease: EASE } }
          : undefined
      }
      className={cn("h-full cursor-pointer rounded-[12px]", className)}
    >
      <motion.div
        initial={false}
        animate={{
          clipPath: shutterOpen ? SHUTTER_OPEN : SHUTTER_CLOSED,
          opacity: shutterOpen ? 1 : 0,
          y: shutterOpen ? 0 : 28,
          scale: shutterOpen ? 1 : 0.96,
        }}
        transition={{
          duration: motionOn ? (shutterOpen ? 0.65 : 0.25) : 0,
          ease: EASE,
          delay:
            motionOn && shutterOpen ? Math.min((index % 2) * 0.08, 0.16) : 0,
        }}
        className="h-full will-change-transform"
      >
        <PointerSheenCard
          as="article"
          className={cn(
            "editorial-card flex h-full flex-col overflow-hidden rounded-[12px] transition-[border-color] duration-[var(--dur-base)] ease-[var(--ease-fluid)] hover:border-border-strong",
            featured && "lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]",
          )}
        >
          {/* Media Preview Frame */}
          <div
            className={cn(
              "relative overflow-hidden bg-surface-stone/75",
              featured
                ? "border-b border-border-hairline lg:border-b-0 lg:border-r"
                : "border-b border-border-hairline",
            )}
          >
            <div className="relative aspect-[16/10] p-4 sm:p-5">
              <div className="flex h-full flex-col overflow-hidden rounded-[8px] border border-border-hairline bg-surface-charcoal shadow-sm">
                {/* Architectural Window Bar */}
                <div className="relative z-10 flex items-center justify-between gap-2 border-b border-border-hairline bg-surface-paper px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-vermilion"
                    />
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-ochre"
                    />
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-forest"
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
                      className="notranslate font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-cobalt"
                    >
                      {project.semester}
                    </span>
                  ) : null}
                </div>

                {/* Parallax media */}
                <div ref={mediaRef} className="relative flex-1 overflow-hidden">
                  <motion.div
                    style={motionOn ? { y: mediaY } : undefined}
                    className="absolute inset-[-9%]"
                  >
                    <div className="h-full w-full transition-transform duration-[700ms] ease-[var(--ease-out-expo)] will-change-transform group-hover:scale-[1.03]">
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
                          sizes="(min-width: 1024px) 45vw, 90vw"
                          quality={100}
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <div
                          className={cn(
                            "relative flex h-full flex-col justify-between p-4 sm:p-5",
                            posterClass,
                          )}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="meta-label text-ink-inverse-soft">
                              {project.category}
                            </span>
                            <span className="meta-label text-ink-inverse-soft">
                              {project.year}
                            </span>
                          </div>

                          <p className="font-sans text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.05em] text-ink-inverse">
                            {number}
                          </p>

                          <ul
                            translate="no"
                            className="notranslate flex flex-wrap gap-1.5"
                          >
                            {project.stack.slice(0, 3).map((tech) => (
                              <li
                                key={tech}
                                className="rounded-[5px] border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-ink-inverse"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </motion.div>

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

          {/* Content */}
          <div
            className={cn(
              "flex flex-1 flex-col p-5 sm:p-6",
              featured && "lg:p-8",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="meta-label font-semibold text-plum">
                {number} / {project.category}
              </span>
              <span className="meta-label text-ink-muted">{project.year}</span>
            </div>

            <h3
              translate="no"
              className="notranslate mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink-primary transition-colors duration-[var(--dur-fast)] group-hover:text-vermilion sm:text-2xl"
            >
              {project.title}
            </h3>

            <p
              translate="no"
              className="meta-label notranslate mt-1.5 font-semibold text-cobalt"
            >
              {project.role}
            </p>

            <p className="mt-4 max-w-[58ch] text-sm leading-[1.65] text-ink-secondary">
              {project.description}
            </p>

            {featured ? (
              <ul className="mt-5 space-y-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm leading-relaxed text-ink-secondary"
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
            ) : null}

            <ul translate="no" className="notranslate mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-[6px] border border-border-hairline bg-canvas-base px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-ink-primary"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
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
          </div>
        </PointerSheenCard>
      </motion.div>
    </motion.div>
  );
}
