import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Github,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/projects";
import PointerSheenCard from "./PointerSheenCard";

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
      className="group/link inline-flex items-center gap-1.5 text-xs text-alabaster-300 transition-colors duration-[var(--dur-fast)] hover:text-mineral-300"
    >
      <Icon aria-hidden="true" size={14} strokeWidth={1.5} />
      <span className="relative">
        {label}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-mineral-500 transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover/link:scale-x-100" />
      </span>
    </a>
  );
}

export function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <PointerSheenCard
      as="article"
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-obsidian-900/50 transition-[border-color,background-color] duration-[var(--dur-base)] ease-[var(--ease-fluid)] hover:border-line-strong hover:bg-obsidian-900/80",
        featured && "lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]",
      )}
    >
      {/* Media frame */}
      <div
        className={cn(
          "relative overflow-hidden bg-obsidian-950",
          featured
            ? "border-b border-line lg:border-b-0 lg:border-r"
            : "border-b border-line",
        )}
      >
        <div
          aria-hidden="true"
          className="ambient-stage absolute inset-0 opacity-50"
        />

        <div className="relative aspect-[16/10] p-4 sm:p-5">
          <div className="flex h-full flex-col overflow-hidden rounded-[6px] border border-line bg-obsidian-950/85">
            {/* Browser chrome dots */}
            <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-alabaster-500/40"
              />
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-alabaster-500/25"
              />
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-alabaster-500/15"
              />
              <span className="ml-2 truncate font-mono text-[10px] tracking-[0.08em] text-alabaster-500">
                {project.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                .app
              </span>
            </div>

            <div className="relative flex flex-1 flex-col justify-between p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="meta-label">{project.category}</span>
                <span className="meta-label">{project.year}</span>
              </div>

              <p className="font-sans text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-none tracking-[-0.05em] text-alabaster-100/90">
                {number}
              </p>

              <ul className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 3).map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[4px] border border-line px-1.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-alabaster-500"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={cn("flex flex-1 flex-col p-5 sm:p-6", featured && "lg:p-8")}>
        <div className="flex items-center justify-between gap-3">
          <span className="meta-label">
            {number} / {project.category}
          </span>
          <span className="meta-label">{project.year}</span>
        </div>

        <h3 className="mt-4 text-xl font-normal leading-snug tracking-[-0.01em] text-alabaster-100 transition-colors duration-[var(--dur-fast)] group-hover:text-mineral-300 sm:text-2xl">
          {project.title}
        </h3>

        <p className="meta-label mt-2 text-mineral-500">{project.role}</p>

        <p className="mt-4 max-w-[58ch] text-sm leading-[1.65] text-alabaster-300">
          {project.description}
        </p>

        {featured ? (
          <ul className="mt-5 space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm leading-relaxed text-alabaster-300"
              >
                <Check
                  aria-hidden="true"
                  size={14}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-mineral-500"
                />
                {feature}
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-[4px] border border-line px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-alabaster-500"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
          {project.demo ? (
            <ProjectLink href={project.demo} label="Live demo" icon={ExternalLink} />
          ) : null}
          {project.repo ? (
            <ProjectLink href={project.repo} label="Source" icon={Github} />
          ) : null}
          {project.figma ? (
            <ProjectLink href={project.figma} label="Figma" icon={ExternalLink} />
          ) : null}

          <span
            aria-hidden="true"
            className="ml-auto inline-flex size-8 items-center justify-center rounded-[6px] border border-line text-alabaster-300 transition-[transform,border-color,color] duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-mineral-500/40 group-hover:text-mineral-300"
          >
            <ArrowUpRight size={15} strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </PointerSheenCard>
  );
}
