import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" className="scroll-mt-24 border-t border-line">
      <div className="container-shell section-y">
        <div className="grid gap-6 md:grid-cols-12 md:gap-x-[3.5vw]">
          <div className="md:col-span-4">
            <p className="meta-label">04 // Selected Work</p>
            <h2 className="mt-4 max-w-[18ch] text-balance text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.2] tracking-[-0.02em] text-alabaster-100">
              Systems built for the real world.
            </h2>
          </div>
          <p className="max-w-[48ch] text-sm leading-[1.65] text-alabaster-300 md:col-span-5 md:col-start-8">
            A selection of projects focused on architecture, data integrity, and
            operational reliability — from desktop POS systems to real-time IoT
            dashboards.
          </p>
        </div>

        <div className="mt-10 md:mt-14">
          {featured ? <ProjectCard project={featured} index={0} featured /> : null}

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {rest.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index + 1}
              />
            ))}

            {rest.length % 2 === 1 ? (
              <a
                href="https://github.com/brilianfatihwicaksono2005-code"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[12rem] flex-col justify-center gap-6 rounded-[8px] border border-line bg-obsidian-900/30 p-6 transition-colors duration-[var(--dur-base)] ease-[var(--ease-fluid)] hover:border-line-strong hover:bg-obsidian-900/60"
              >
                <span className="meta-label">More on GitHub</span>
                <div className="flex w-full items-end justify-between gap-4">
                  <p className="max-w-[24ch] text-lg font-light leading-snug tracking-[-0.01em] text-alabaster-100 transition-colors duration-[var(--dur-fast)] group-hover:text-mineral-300">
                    Explore additional experiments and repositories.
                  </p>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-[6px] border border-line text-alabaster-300 transition-[transform,border-color,color] duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-mineral-500/40 group-hover:text-mineral-300"
                  >
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </span>
                </div>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
