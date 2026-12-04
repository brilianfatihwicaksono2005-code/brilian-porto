import { projects } from "@/lib/projects";
import ProjectsGrid from "./ProjectsGrid";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-border-hairline"
    >
      <div className="container-shell section-y">
        <div className="grid gap-6 md:grid-cols-12 md:gap-x-[3.5vw]">
          <div className="md:col-span-5">
            <Reveal>
              <p className="meta-label font-semibold text-plum">
                CHAPTER .04 // SELECTED WORKS
              </p>
              <h2 className="mt-4 max-w-[16ch] text-balance text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink-primary">
                Systems built for the real world.
              </h2>
            </Reveal>
          </div>
          <p className="max-w-[48ch] self-end text-sm leading-[1.7] text-ink-secondary sm:text-base md:col-span-5 md:col-start-8">
            Seven shipped software, IoT, mobile, UI/UX, and 3D environment
            projects from Semester 2 to Semester 5. Click any card to inspect
            architecture, highlights, and live video demos.
          </p>
        </div>

        <ProjectsGrid projects={projects} />
      </div>
    </section>
  );
}
