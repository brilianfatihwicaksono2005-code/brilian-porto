"use client";

import { useState, type ReactNode } from "react";
import type { Project } from "@/lib/projects";
import FeaturedProjectStage from "./FeaturedProjectStage";
import ParallaxLayer from "./ParallaxLayer";
import { ProjectCard } from "./ProjectCard";
import ProjectDetailModal, { type SelectedProject } from "./ProjectDetailModal";

export default function ProjectsGrid({
  projects,
  sectionHeader,
}: {
  projects: Project[];
  sectionHeader?: ReactNode;
}) {
  const [selected, setSelected] = useState<SelectedProject | null>(null);
  const [featured, ...rest] = projects;

  return (
    <>
      {featured ? (
        <FeaturedProjectStage
          project={featured}
          sectionHeader={sectionHeader}
          onOpen={() => setSelected({ project: featured, index: 0 })}
        />
      ) : null}

      <div className="container-shell pb-[clamp(4.5rem,8.5vw,8.5rem)]">
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {rest.map((project, index) => (
            <ParallaxLayer
              key={project.title}
              offset={index % 2 === 0 ? 18 : -22}
              disableOnMobile
              className="h-full"
              innerClassName="h-full"
            >
              <div
                id={`project-${index + 1}`}
                className="h-full scroll-mt-24"
              >
                <ProjectCard
                  project={project}
                  index={index + 1}
                  onOpen={() => setSelected({ project, index: index + 1 })}
                />
              </div>
            </ParallaxLayer>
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
