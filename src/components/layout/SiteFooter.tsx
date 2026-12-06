import { ArrowUpRight, FileText, Github, Mail } from "lucide-react";
import ParallaxLayer from "@/components/ParallaxLayer";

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
    value: "PDF — 627 KB",
    href: "/Brilian_Fatih_Wicaksono.pdf",
    icon: FileText,
    external: true,
  },
] as const;

export default function SiteFooter() {
  return (
    <footer className="border-t border-border-hairline pb-20 lg:pb-24">
      <div className="container-shell pt-14 pb-8 sm:pt-20">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-x-[3.5vw]">
          <div>
            <p className="meta-label font-semibold text-cobalt">
              ELSEWHERE // CONNECT
            </p>
            <h2 className="mt-3 max-w-[20ch] text-balance text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-primary">
              Ready to ship your next product.
            </h2>
            <a
              href={`mailto:${email}`}
              className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors duration-[var(--dur-fast)] hover:text-vermilion"
            >
              <span className="relative">
                {email}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-vermilion transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:scale-x-100" />
              </span>
              <ArrowUpRight
                aria-hidden="true"
                size={15}
                strokeWidth={1.75}
                className="transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <ul className="border-t border-border-hairline">
            {elsewhere.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label} className="border-b border-border-hairline">
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="flex shrink-0 items-center gap-3">
                    <Icon
                      aria-hidden="true"
                      size={15}
                      strokeWidth={1.75}
                      className="text-cobalt transition-colors duration-[var(--dur-fast)] group-hover:text-vermilion"
                    />
                    <span className="text-sm font-medium text-ink-primary">
                      {label}
                    </span>
                  </span>
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      translate="no"
                      className="notranslate max-w-[46vw] truncate font-mono text-[11px] text-ink-muted sm:max-w-none"
                    >
                      {value}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.75}
                      className="shrink-0 text-ink-muted transition-[transform,color] duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vermilion"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="mt-14 overflow-hidden border-t border-border-hairline pt-8">
          <ParallaxLayer offset={24}>
            <p
              aria-hidden="true"
              translate="no"
              className="notranslate select-none text-center text-[clamp(3.6rem,18vw,15rem)] font-bold leading-[0.85] tracking-[-0.05em] text-ink-primary"
            >
              BRILIAN
            </p>
          </ParallaxLayer>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta-label text-ink-muted">
            © 2026{" "}
            <span translate="no" className="notranslate">
              Brilian Fatih Wicaksono
            </span>
            . All rights reserved.
          </p>
          <p
            translate="no"
            className="meta-label notranslate flex items-center gap-2 text-ink-secondary"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-forest"
            />
            Demak, ID · GMT+7
          </p>
        </div>
      </div>
    </footer>
  );
}
