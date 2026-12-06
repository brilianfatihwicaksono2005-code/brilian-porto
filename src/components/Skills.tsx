"use client";

import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Cpu,
  Database,
  Figma,
  Gamepad2,
  GitBranch,
  Globe,
  Monitor,
  ScanEye,
  Smartphone,
} from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import ParallaxLayer from "./ParallaxLayer";
import Reveal from "./Reveal";
import ScrollPopCard from "./ScrollPopCard";

type StackCategory = {
  id: string;
  title: string;
  items: string[];
  icon: LucideIcon;
};

const stackCategories: StackCategory[] = [
  {
    id: "languages",
    title: "Languages",
    items: [
      "Java",
      "Dart",
      "PHP",
      "JavaScript / TypeScript",
      "SQL",
      "Python",
      "HTML / CSS",
    ],
    icon: Code2,
  },
  {
    id: "web",
    title: "Web & API",
    items: ["Next.js", "React", "REST API", "Tailwind CSS"],
    icon: Globe,
  },
  {
    id: "mobile",
    title: "Mobile",
    items: ["Flutter", "Native Android (Java)"],
    icon: Smartphone,
  },
  {
    id: "desktop",
    title: "Desktop Systems",
    items: ["Java Swing", "JDBC", "POS Systems"],
    icon: Monitor,
  },
  {
    id: "database",
    title: "Database & Architecture",
    items: ["MySQL", "ACID Transactions", "HikariCP", "DAO Pattern", "Singleton"],
    icon: Database,
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    items: ["Figma", "User Flow Mapping", "Interactive Prototyping"],
    icon: Figma,
  },
  {
    id: "iot",
    title: "IoT & Field Integration",
    items: ["Sensor Ingestion", "Real-Time Telemetry", "Multi-Coop Monitoring"],
    icon: Cpu,
  },
  {
    id: "devops",
    title: "DevOps & Tooling",
    items: ["Git", "GitHub Actions", "Docker", "Vercel"],
    icon: GitBranch,
  },
  {
    id: "vision-game",
    title: "Game Art & Computer Vision",
    items: ["Unreal Engine 5", "Fab", "CVAT", "SAM Anchors", "OpenCV"],
    icon: ScanEye,
  },
];

const PIPELINE_TAGS = [
  "TypeScript",
  "Next.js",
  "Java Swing",
  "MySQL · HikariCP",
  "Flutter & Dart",
  "Native Android",
  "Figma",
  "IoT REST API",
  "Unreal Engine 5",
  "CVAT & OpenCV",
  "Docker",
  "GitHub Actions",
];

export default function Skills() {
  return (
    <section
      id="stack"
      className="scroll-mt-24 border-t border-border-hairline"
    >
      <div className="container-shell section-y">
        <div className="grid gap-6 md:grid-cols-12 md:gap-x-[3.5vw]">
          <div className="md:col-span-5">
            <Reveal>
              <p className="meta-label font-semibold text-cobalt">
                CHAPTER .03 // TECH STACK
              </p>
              <h2 className="mt-4 max-w-[16ch] text-balance text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink-primary">
                MANY TOOLS // ONE PIPELINE
              </h2>
            </Reveal>
          </div>
          <p className="max-w-[48ch] self-end text-sm leading-[1.7] text-ink-secondary sm:text-base md:col-span-5 md:col-start-8">
            A full-spectrum engineering toolkit spanning web, cross-platform
            mobile, ACID-backed desktop systems, IoT data ingestion, 3D game
            environments, and computer vision pipelines.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-14">
          {stackCategories.map((category, index) => {
            const Icon = category.icon;
            const SecondaryIcon =
              category.id === "vision-game" ? Gamepad2 : null;
            const code = String(index + 1).padStart(2, "0");
            const columnParallax = [20, -16, 26][index % 3] ?? 0;

            return (
              <ParallaxLayer
                key={category.id}
                offset={columnParallax}
                disableOnMobile
                className="h-full"
                innerClassName="h-full"
              >
                <ScrollPopCard
                  index={index}
                  columns={3}
                  yOffset={26}
                  initialScale={0.94}
                  amount={0.14}
                  className="h-full"
                >
                  <article className="editorial-card group relative h-full overflow-hidden rounded-[10px] p-5 transition-[transform,border-color] duration-[var(--dur-fast)] ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-cobalt/50">
                <div className="flex items-center justify-between gap-3 border-b border-border-hairline pb-3.5">
                  <div>
                    <span className="meta-label text-[10px] font-semibold text-cobalt">
                      {code} {"//"} DISCIPLINE
                    </span>
                    <h3 className="mt-0.5 text-base font-semibold tracking-[-0.01em] text-ink-primary">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex size-9 items-center justify-center gap-1 rounded-[8px] border border-border-hairline bg-surface-stone/70 text-cobalt transition-colors duration-[var(--dur-fast)] group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-ink-inverse">
                    <Icon aria-hidden="true" size={16} strokeWidth={1.75} />
                    {SecondaryIcon ? (
                      <SecondaryIcon
                        aria-hidden="true"
                        size={14}
                        strokeWidth={1.75}
                      />
                    ) : null}
                  </div>
                </div>

                <ul
                  translate="no"
                  className="notranslate mt-4 flex flex-wrap gap-1.5"
                >
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-[6px] border border-border-hairline bg-canvas-base px-2.5 py-1 font-mono text-[11px] tracking-[0.04em] text-ink-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                </article>
                </ScrollPopCard>
              </ParallaxLayer>
            );
          })}
        </div>

        <ScrollPopCard
          yOffset={20}
          initialScale={0.97}
          amount={0.18}
          className="mt-8"
        >
          <div
            translate="no"
            className="editorial-card notranslate relative overflow-hidden rounded-[10px] py-2.5"
          >
            <Marquee pauseOnHover className="[--duration:28s]">
              {PIPELINE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[6px] border border-border-hairline bg-surface-stone/65 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-primary"
                >
                  {tag}
                </span>
              ))}
            </Marquee>
          </div>
        </ScrollPopCard>
      </div>
    </section>
  );
}
