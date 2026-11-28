import Image from "next/image";

const facts = [
  { label: "Degree", value: "D-IV TRPL" },
  { label: "GPA", value: "3.70 / 4.00" },
];

const principles = [
  "Clean architecture",
  "Data integrity",
  "Operational reliability",
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line">
      <div className="container-shell section-y">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-x-[3.5vw]">
          <div>
            <p className="meta-label">01 // About</p>

            <div className="group mt-6 max-w-[18rem] overflow-hidden rounded-[8px] border border-line bg-obsidian-900">
              <Image
                src="/foto.jpg"
                alt="Brilian Fatih Wicaksono"
                width={900}
                height={1200}
                sizes="(min-width: 768px) 30vw, 80vw"
                className="aspect-[3/4] w-full object-cover grayscale transition-transform duration-700 ease-[var(--ease-fluid)] group-hover:scale-[1.02]"
              />
            </div>

            <dl className="mt-6 grid max-w-[18rem] grid-cols-2 border-l border-t border-line">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b border-r border-line p-3.5"
                >
                  <dt className="meta-label">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm text-alabaster-100">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:pt-1">
            <h2 className="max-w-[22ch] text-balance text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.2] tracking-[-0.02em] text-alabaster-100">
              Engineering software with intent.
            </h2>

            <div className="mt-6 max-w-[58ch] space-y-4 text-base leading-[1.65] text-alabaster-300">
              <p>
                I am Brilian Fatih Wicaksono, a Software Engineering Technology
                student at Universitas Gadjah Mada, originally from Demak,
                Central Java.
              </p>
              <p>
                I specialize in software development and am actively seeking
                opportunities to enhance my expertise and contribute to a
                technology company. My work centers on readable code,
                dependable data flows, and interfaces that stay out of the
                user&apos;s way.
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
              {principles.map((principle) => (
                <li
                  key={principle}
                  className="meta-label flex items-center gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-mineral-500"
                  />
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
