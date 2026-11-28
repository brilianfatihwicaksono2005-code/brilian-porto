"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, FileText } from "lucide-react";

const specs = [
  { label: "Base", value: "Demak, ID" },
  { label: "Focus", value: "Full-stack" },
  { label: "Stack", value: "TypeScript" },
  { label: "Status", value: "Open to work" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="ambient-stage pointer-events-none absolute inset-0 -z-10"
      />

      <div className="container-shell flex min-h-[calc(100dvh_-_var(--spacing-header))] flex-col justify-center pb-[clamp(4.5rem,9vw,9rem)] pt-[calc(var(--spacing-header)_+_clamp(3rem,7vw,6rem))]">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-[3.5vw]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="md:col-span-8"
          >
            <p className="meta-label flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-mineral-500"
              />
              00 // Software Engineer
            </p>

            <h1 className="mt-6 max-w-[16ch] text-balance text-[clamp(2.5rem,6vw,5.25rem)] font-light leading-[1.08] tracking-[-0.03em] text-alabaster-100">
              I build clean, reliable software that ships.
            </h1>

            <p className="mt-6 max-w-[58ch] text-base leading-[1.65] text-alabaster-300 sm:text-[1.0625rem]">
              Full-stack developer focused on system architecture, clean code,
              and production-ready products. I turn complex problems into
              simple, maintainable systems.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex h-11 items-center gap-2 rounded-[8px] bg-mineral-500 px-5 text-sm font-medium text-obsidian-950 transition-colors duration-[var(--dur-fast)] hover:bg-mineral-300"
              >
                View selected work
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.5}
                  className="transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-line px-5 text-sm font-medium text-alabaster-100 transition-colors duration-[var(--dur-fast)] hover:border-line-strong hover:bg-obsidian-900"
              >
                <FileText aria-hidden="true" size={16} strokeWidth={1.5} />
                Download resume
              </a>
            </div>
          </motion.div>

          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
            className="md:col-span-4 md:self-end"
            aria-label="Profile summary"
          >
            <dl className="grid grid-cols-2 border-l border-t border-line">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="border-b border-r border-line p-4"
                >
                  <dt className="meta-label">{spec.label}</dt>
                  <dd className="mt-2 text-sm text-alabaster-100">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="meta-label mt-4 leading-relaxed">
              Software Engineering Technology
              <br />
              Universitas Gadjah Mada
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
