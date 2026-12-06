"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, Check, ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/lib/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

export type SelectedProject = { project: Project; index: number };

function DetailGrid({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null;

  return (
    <div>
      <p className="meta-label font-semibold text-cobalt">{title}</p>
      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 rounded-[8px] border border-border-hairline bg-surface-stone/50 p-3.5 text-sm leading-relaxed text-ink-primary"
          >
            <Check
              aria-hidden="true"
              size={14}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0 text-forest"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProjectDetailModal({
  selected,
  onClose,
  projects,
  onNavigate,
}: {
  selected: SelectedProject | null;
  onClose: () => void;
  projects: Project[];
  onNavigate: (index: number) => void;
}) {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const project = selected?.project ?? null;

  const nextIndex = selected ? (selected.index + 1) % projects.length : 0;
  const nextProject = projects[nextIndex];
  const nextNumber = String(nextIndex + 1).padStart(2, "0");

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, lenis, onClose]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [project]);

  const number = selected ? String(selected.index + 1).padStart(2, "0") : "";

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-surface-charcoal/70 p-3 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="flex max-h-[90dvh] w-full max-w-[min(92vw,900px)] flex-col overflow-hidden rounded-[12px] border border-border-strong bg-surface-paper text-ink-primary shadow-[0_32px_90px_rgb(23_22_20/0.35)]"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-border-hairline px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="meta-label font-semibold text-vermilion">
                  {number}
                </span>
                <span className="meta-label text-ink-secondary">
                  {project.category}
                </span>
                <span className="meta-label font-semibold text-cobalt">
                  {project.year}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-border-hairline bg-surface-stone/60 text-ink-primary transition-colors duration-[var(--dur-fast)] hover:border-vermilion hover:bg-vermilion hover:text-ink-inverse"
              >
                <X aria-hidden="true" size={16} strokeWidth={1.75} />
              </button>
            </div>

            {/* Scrollable body */}
            <div
              ref={bodyRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6"
            >
              {project.videoSrc ? (
                <video
                  key={project.title}
                  src={project.videoSrc}
                  poster={project.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full rounded-[8px] border border-border-hairline bg-surface-charcoal"
                />
              ) : project.poster ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-border-hairline bg-surface-charcoal">
                  <Image
                    src={project.poster}
                    alt={project.title}
                    fill
                    sizes="90vw"
                    quality={100}
                    unoptimized
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  key={project.title}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-border-hairline bg-surface-charcoal text-ink-inverse"
                >
                  <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="meta-label text-ink-inverse-soft">
                        {project.category}
                      </span>
                      <span className="meta-label text-ink-inverse-soft">
                        {project.year}
                      </span>
                    </div>
                    <p className="font-sans text-[clamp(3rem,9vw,6rem)] font-bold leading-none tracking-[-0.05em] text-ink-inverse">
                      {number}
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <li
                          key={tech}
                          className="rounded-[6px] border border-border-inverse bg-white/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-ink-inverse"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <h2
                  id="project-modal-title"
                  translate="no"
                  className="notranslate max-w-[26ch] text-balance text-[clamp(1.5rem,2.8vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-primary"
                >
                  {project.title}
                </h2>
                <p
                  translate="no"
                  className="meta-label notranslate mt-2 font-semibold text-vermilion"
                >
                  {project.role}
                </p>
              </div>

              <p className="mt-4 max-w-[64ch] text-sm leading-[1.7] text-ink-secondary sm:text-base">
                {project.overview ?? project.description}
              </p>

              <div className="mt-8 space-y-8">
                <DetailGrid title="Key Features" items={project.features} />
                <DetailGrid title="Highlights" items={project.highlights} />

                {project.architecture && project.architecture.length > 0 ? (
                  <div>
                    <p className="meta-label font-semibold text-cobalt">
                      Architecture
                    </p>
                    <ul className="mt-3 space-y-2 border-t border-border-hairline pt-3">
                      {project.architecture.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-cobalt"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div>
                  <p className="meta-label font-semibold text-cobalt">
                    Tech Stack
                  </p>
                  <ul
                    translate="no"
                    className="notranslate mt-3 flex flex-wrap gap-1.5"
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-[6px] border border-border-hairline bg-canvas-base px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] text-ink-primary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {project.demo || project.figma || project.repo ? (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border-hairline pt-6">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-11 items-center gap-2 rounded-[8px] bg-vermilion px-5 text-sm font-semibold text-ink-inverse transition-transform duration-[var(--dur-fast)] hover:-translate-y-0.5"
                    >
                      Live demo
                      <ArrowUpRight
                        aria-hidden="true"
                        size={16}
                        strokeWidth={1.75}
                        className="transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  ) : null}

                  {project.figma ? (
                    <a
                      href={project.figma}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-border-hairline bg-surface-stone/65 px-5 text-sm font-semibold text-ink-primary transition-colors duration-[var(--dur-fast)] hover:border-border-strong"
                    >
                      <ExternalLink
                        aria-hidden="true"
                        size={16}
                        strokeWidth={1.75}
                      />
                      Figma
                    </a>
                  ) : null}

                  {project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-border-hairline bg-surface-stone/65 px-5 text-sm font-semibold text-ink-primary transition-colors duration-[var(--dur-fast)] hover:border-border-strong"
                    >
                      <Github
                        aria-hidden="true"
                        size={16}
                        strokeWidth={1.75}
                      />
                      Source
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Interactive Next-Project Footer Strip */}
            {nextProject ? (
              <button
                type="button"
                onClick={() => onNavigate(nextIndex)}
                aria-label={`Next project: ${nextProject.title}`}
                data-cursor="NEXT"
                data-no-magnetic
                className="group/nav relative flex w-full items-center justify-between gap-4 overflow-hidden border-t border-ink-primary bg-surface-charcoal px-5 py-4 text-left text-ink-inverse transition-colors sm:px-6 sm:py-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-vermilion transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover/nav:scale-x-100"
                />
                <span className="relative flex min-w-0 flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="meta-label shrink-0 text-ink-inverse-soft transition-colors duration-[var(--dur-fast)] group-hover/nav:text-ink-inverse">
                    Next Project
                  </span>
                  <span
                    translate="no"
                    className="notranslate max-w-full truncate text-base font-semibold tracking-[-0.02em] text-ink-inverse sm:text-xl"
                  >
                    {nextProject.title}
                  </span>
                </span>
                <span className="relative flex shrink-0 items-center gap-2">
                  <span className="meta-label font-semibold text-ink-inverse-soft transition-colors duration-[var(--dur-fast)] group-hover/nav:text-ink-inverse">
                    {nextNumber}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.75}
                    className="text-ink-inverse transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover/nav:-translate-y-0.5 group-hover/nav:translate-x-0.5"
                  />
                </span>
              </button>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
