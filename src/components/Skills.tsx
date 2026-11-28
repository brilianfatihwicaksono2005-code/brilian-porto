import type { ComponentType } from "react";
import { ScanEye, SquareDashedMousePointer, Webhook } from "lucide-react";
import {
  SiDocker,
  SiGit,
  SiGithubactions,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiVercel,
  SiVuedotjs,
} from "react-icons/si";

type SkillIcon = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

type Skill = {
  name: string;
  icon: SkillIcon;
  group: "Frontend" | "Backend" | "Data" | "Tooling" | "Vision";
};

const skills: Skill[] = [
  { name: "Next.js", icon: SiNextdotjs, group: "Frontend" },
  { name: "React", icon: SiReact, group: "Frontend" },
  { name: "Vue.js 3", icon: SiVuedotjs, group: "Frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, group: "Frontend" },
  { name: "Laravel", icon: SiLaravel, group: "Backend" },
  { name: "Node.js", icon: SiNodedotjs, group: "Backend" },
  { name: "REST API", icon: Webhook, group: "Backend" },
  { name: "Python", icon: SiPython, group: "Backend" },
  { name: "MySQL", icon: SiMysql, group: "Data" },
  { name: "CVAT", icon: SquareDashedMousePointer, group: "Vision" },
  { name: "Computer Vision", icon: ScanEye, group: "Vision" },
  { name: "Git", icon: SiGit, group: "Tooling" },
  { name: "Docker", icon: SiDocker, group: "Tooling" },
  { name: "GitHub Actions", icon: SiGithubactions, group: "Tooling" },
  { name: "Vercel", icon: SiVercel, group: "Tooling" },
  { name: "WSL2 / Linux", icon: SiLinux, group: "Tooling" },
];

export default function Skills() {
  return (
    <section id="capabilities" className="scroll-mt-24 border-t border-line">
      <div className="container-shell section-y">
        <div className="grid gap-10 md:grid-cols-12 md:gap-x-[3.5vw]">
          <div className="md:col-span-4">
            <p className="meta-label">03 // Capabilities</p>
            <h2 className="mt-4 max-w-[18ch] text-balance text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.2] tracking-[-0.02em] text-alabaster-100">
              Tools I work with.
            </h2>
            <p className="mt-4 max-w-[36ch] text-sm leading-[1.65] text-alabaster-300">
              A focused toolkit for building interfaces, services, and the data
              layer between them.
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-4">
              {skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div
                    key={skill.name}
                    className="group border-b border-r border-line p-4 transition-colors duration-[var(--dur-fast)] hover:bg-obsidian-900/60"
                  >
                    <div className="flex size-11 items-center justify-center rounded-[8px] border border-line bg-obsidian-800 transition-[transform,border-color] duration-[var(--dur-fast)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:border-mineral-500/40">
                      <Icon
                        aria-hidden
                        className="size-5 text-alabaster-300 transition-colors duration-[var(--dur-fast)] group-hover:text-mineral-300"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-snug text-alabaster-100">
                      {skill.name}
                    </p>
                    <p className="meta-label mt-1">{skill.group}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
