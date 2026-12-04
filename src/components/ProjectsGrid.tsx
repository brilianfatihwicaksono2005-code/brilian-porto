"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import ProjectDetailModal, { type SelectedProject } from "./ProjectDetailModal";

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<SelectedProject | null>(null);
  const [featured, ...rest] = projects;

  return (
    <>
      <div className="mt-10 md:mt-14">
        {featured ? (
          <div id="project-0" className="scroll-mt-24">
            <ProjectCard
              project={featured}
              index={0}
              featured
              onOpen={() => setSelected({ project: featured, index: 0 })}
            />
          </div>
        ) : null}

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {rest.map((project, index) => (
            <div
              key={project.title}
              id={`project-${index + 1}`}
              className="scroll-mt-24"
            >
              <ProjectCard
                project={project}
                index={index + 1}
                onOpen={() => setSelected({ project, index: index + 1 })}
              />
            </div>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        selected={selected}
        onClose={() => setSelected(null)}
        projects={projects}
        onNavigate={(index) => {
          const next = projects[index];
          if (next) setSelected({ project: next, index });
        }}
      />
    </>
  );
}
