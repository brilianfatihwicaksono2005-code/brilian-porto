import { ArrowUpRight } from "lucide-react";
import InteractivePhotoDeck from "./InteractivePhotoDeck";
import ParallaxLayer from "./ParallaxLayer";
import Reveal from "./Reveal";
import RevealWords from "./RevealWords";
import ScrollPopCard from "./ScrollPopCard";

const principles = [
  { label: "Clean Architecture", dotClass: "bg-forest" },
  { label: "Data Integrity", dotClass: "bg-cobalt" },
  { label: "Operational Reliability", dotClass: "bg-vermilion" },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-border-hairline"
    >
      <div className="container-shell section-y">
        <div className="grid grid-cols-1 items-center gap-y-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:gap-x-[4vw]">
          <ParallaxLayer
            offset={34}
            className="flex justify-center lg:justify-start"
            innerClassName="w-full flex justify-center lg:justify-start"
          >
            <ScrollPopCard
              yOffset={30}
              initialScale={0.93}
              initialRotate={-2}
              amount={0.16}
              className="flex w-full justify-center lg:justify-start"
            >
              <InteractivePhotoDeck />
            </ScrollPopCard>
          </ParallaxLayer>

          <ParallaxLayer offset={-20}>
            <Reveal>
              <p className="meta-label font-semibold text-forest">
                CHAPTER .02 // ABOUT ME
              </p>
              <h2 className="mt-4 max-w-[18ch] text-balance text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink-primary">
                Engineering software with intent.
              </h2>
            </Reveal>

            <div className="mt-6 max-w-[58ch] space-y-5 text-base leading-[1.7] text-ink-secondary sm:text-[1.0625rem]">
              <RevealWords
                text="I am Brilian Fatih Wicaksono, a Software Engineering Technology student at Universitas Gadjah Mada maintaining a 3.70 GPA, originally from Demak, Central Java."
                highlights={{
                  "Software Engineering": "text-forest font-semibold",
                  "Universitas Gadjah Mada": "text-cobalt font-semibold",
                  "3.70": "text-vermilion font-semibold",
                }}
                protectedTerms={[
                  "Brilian Fatih Wicaksono",
                  "Software Engineering Technology",
                  "Universitas Gadjah Mada",
                  "GPA",
                  "3.70",
                  "Demak",
                ]}
              />
              <RevealWords
                text="From real-time Next.js IoT dashboards and Flutter mobile apps to ACID-compliant Java Swing desktop systems and UI/UX prototypes, I care about dependable data flows and interfaces that feel effortless."
                highlights={{
                  "UI/UX": "text-plum font-semibold",
                  "IoT dashboards": "text-cobalt font-semibold",
                  "Flutter mobile": "text-forest font-semibold",
                }}
                protectedTerms={[
                  "Next.js",
                  "IoT",
                  "Flutter",
                  "ACID-compliant Java Swing",
                  "UI/UX",
                ]}
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-[8px] bg-forest px-5 text-sm font-semibold text-ink-inverse transition-transform duration-[var(--dur-fast)] hover:-translate-y-0.5"
              >
                See My Resume
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform duration-[var(--dur-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-border-hairline pt-6">
              {principles.map((principle) => (
                <li
                  key={principle.label}
                  className="meta-label flex items-center gap-2 text-ink-secondary"
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${principle.dotClass}`}
                  />
                  {principle.label}
                </li>
              ))}
            </ul>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
