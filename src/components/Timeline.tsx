"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

type TimelineItem = {
  period: string;
  title: string;
  subtitle: string;
  highlights?: string[];
};

const timeline: TimelineItem[] = [
  {
    period: "2021 – 2024",
    title: "SMA Negeri 1 Demak",
    subtitle: "Mathematics and Natural Sciences (MIPA)",
  },
  {
    period: "2024 – Present",
    title: "Universitas Gadjah Mada",
    subtitle: "Software Engineering Technology (D-IV TRPL) — IPK 3.70 / 4.00",
  },
  {
    period: "2024 – Present",
    title: "Imagamade (Ikatan Mahasiswa Gadjah Mada Demak)",
    subtitle: "Head of Interests and Talents Division",
  },
  {
    period: "Sep 2025 – Nov 2025",
    title: "Computer Vision Data Annotator",
    subtitle:
      "Wind Turbine Blade Defect Detection Project (CVAT) • 3-Month Contract",
    highlights: [
      "Executed high-precision polygonal segmentation in CVAT across 14 wind turbine blade defect classes at a target throughput of 25 frames per hour.",
      "Performed multi-angle visual verification across Suction Side, Pressure Side, Leading Edge, and Trailing Edge views to maintain cross-frame labeling consistency.",
      "Used AI-assisted tools (Segment Anything Model / SAM anchors and OpenCV) to refine coarse pre-annotations and filter edge cases involving shadows, backlighting, and repair coatings.",
      "Collaborated with project maintainers on quality validation and documented ambiguous defect cases for model training readiness.",
    ],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Timeline() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="scroll-mt-24 border-t border-line">
      <div className="container-shell section-y">
        <div className="grid gap-10 md:grid-cols-12 md:gap-x-[3.5vw]">
          <div className="md:col-span-4">
            <p className="meta-label">02 // Experience</p>
            <h2 className="mt-4 max-w-[18ch] text-balance text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.2] tracking-[-0.02em] text-alabaster-100">
              How I got here.
            </h2>
            <p className="mt-4 max-w-[36ch] text-sm leading-[1.65] text-alabaster-300">
              Education, organizations, and contract work that shaped how I
              approach systems and teams.
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="hidden grid-cols-[6rem_minmax(0,1.4fr)_minmax(0,1fr)_8rem] gap-4 border-b border-line pb-3 md:grid">
              <span className="meta-label">Period</span>
              <span className="meta-label">Role / Study</span>
              <span className="meta-label">Detail</span>
              <span className="meta-label text-right">Status</span>
            </div>

            {timeline.map((item, index) => {
              const active = item.period.includes("Present");

              return (
                <motion.article
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    ease: EASE,
                    delay: reduceMotion ? 0 : index * 0.04,
                  }}
                  className="grid gap-2 border-b border-line py-6 md:grid-cols-[6rem_minmax(0,1.4fr)_minmax(0,1fr)_8rem] md:gap-4 md:py-7"
                >
                  <p className="meta-label">{item.period}</p>

                  <div>
                    <h3 className="text-base font-normal leading-snug text-alabaster-100 md:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-alabaster-300">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="text-xs leading-relaxed text-alabaster-300 md:text-[0.8125rem]">
                    {item.highlights ? (
                      <ul className="space-y-1.5">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-[0.45em] size-1 shrink-0 rounded-full bg-mineral-500/70"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="meta-label">—</span>
                    )}
                  </div>

                  <div className="md:text-right">
                    <span
                      className={cn(
                        "meta-label inline-flex items-center gap-1.5",
                        active && "text-mineral-500",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1.5 rounded-full",
                          active ? "bg-mineral-500" : "bg-alabaster-500/40",
                        )}
                      />
                      {active ? "Current" : "Past"}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
