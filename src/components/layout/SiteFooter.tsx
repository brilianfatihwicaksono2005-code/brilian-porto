import { ArrowUpRight, FileText, Github, Mail } from "lucide-react";

const email = "brilianfatih7i@gmail.com";

const elsewhere = [
  {
    label: "GitHub",
    value: "brilianfatihwicaksono2005-code",
    href: "https://github.com/brilianfatihwicaksono2005-code",
    icon: Github,
    external: true,
  },
  {
    label: "Email",
    value: email,
    href: `mailto:${email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Resume",
    value: "PDF — 120 KB",
    href: "/resume.pdf",
    icon: FileText,
    external: true,
  },
] as const;

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-shell section-y">
        <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-x-[3.5vw]">
          <div>
            <p className="meta-label">06 // ELSEWHERE</p>
            <h2 className="mt-4 max-w-[20ch] text-balance text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.2] tracking-[-0.02em] text-alabaster-100">
              Find me elsewhere.
            </h2>
            <a
              href={`mailto:${email}`}
              className="group mt-6 inline-flex items-center gap-2 text-sm text-alabaster-300 transition-colors duration-[var(--dur-fast)] hover:text-mineral-300"
            >
              <span className="relative">
                {email}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-mineral-500 transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:scale-x-100" />
              </span>
              <ArrowUpRight
                aria-hidden="true"
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <ul className="border-t border-line">
            {elsewhere.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label} className="border-b border-line">
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      aria-hidden="true"
                      size={15}
                      strokeWidth={1.5}
                      className="text-alabaster-500 transition-colors duration-[var(--dur-fast)] group-hover:text-mineral-300"
                    />
                    <span className="text-sm text-alabaster-100">{label}</span>
                  </span>
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate font-mono text-[11px] text-alabaster-500">
                      {value}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.5}
                      className="shrink-0 text-alabaster-500 transition-[transform,color] duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mineral-300"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta-label">
            © 2026 Brilian Fatih Wicaksono. All rights reserved.
          </p>
          <p className="meta-label flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-mineral-500"
            />
            Demak, ID · GMT+7
          </p>
        </div>
      </div>
    </footer>
  );
}
