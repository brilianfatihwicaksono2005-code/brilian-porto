"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import GuestbookForm from "./GuestbookForm";
import ParallaxLayer from "./ParallaxLayer";
import Reveal from "./Reveal";
import ScrollPopCard from "./ScrollPopCard";

const email = "brilianfatih7i@gmail.com";

const links = [
  {
    label: "Email",
    value: email,
    href: `mailto:${email}`,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/brilianfatihwicaksono2005-code",
    href: "https://github.com/brilianfatihwicaksono2005-code",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/brilian-fatih",
    href: "https://www.linkedin.com",
    icon: Linkedin,
  },
] as const;

export default function GuestbookSection() {
  const [isCopied, setIsCopied] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setIsCopied(true);

      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }

      resetTimer.current = window.setTimeout(() => setIsCopied(false), 2000);
    } catch {
      setIsCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border-hairline"
    >
      <div className="container-shell section-y">
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-[3.5vw]">
          <ParallaxLayer
            offset={20}
            disableOnMobile
            className="md:col-span-5"
          >
            <Reveal>
              <p className="meta-label font-semibold text-vermilion">
                CHAPTER .06 // CONTACT
              </p>
              <h2 className="mt-4 max-w-[16ch] text-balance text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink-primary">
                Let&apos;s build something bold.
              </h2>
            </Reveal>
            <p className="mt-4 max-w-[42ch] text-sm leading-[1.7] text-ink-secondary sm:text-base">
              Open to software engineering internships, full-stack product
              roles, UI/UX collaborations, and IoT systems work.
            </p>

            <ul className="mt-10 border-t border-border-hairline">
              {links.map(({ label, value, href, icon: Icon }) => {
                const external = href.startsWith("http");
                const isEmail = label === "Email";

                return (
                  <li
                    key={label}
                    className="border-b border-border-hairline"
                  >
                    <div className="flex items-center gap-2">
                      <a
                        href={href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group flex min-w-0 flex-1 items-center gap-3 py-4"
                      >
                        <Icon
                          aria-hidden="true"
                          size={16}
                          strokeWidth={1.75}
                          className="shrink-0 text-vermilion transition-colors duration-[var(--dur-fast)] group-hover:text-cobalt"
                        />

                        <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <span className="text-sm font-medium text-ink-primary">
                            <span className="relative">
                              {label}
                              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-vermilion transition-transform duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:scale-x-100" />
                            </span>
                          </span>
                          <span
                            translate="no"
                            className="notranslate min-w-0 truncate text-left font-mono text-[11px] text-ink-secondary transition-colors duration-[var(--dur-fast)] group-hover:text-ink-primary sm:text-right"
                          >
                            {value}
                          </span>
                        </span>

                        <ArrowUpRight
                          aria-hidden="true"
                          size={15}
                          strokeWidth={1.75}
                          className="shrink-0 text-ink-muted transition-[transform,color] duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vermilion"
                        />
                      </a>

                      {isEmail ? (
                        <button
                          type="button"
                          onClick={copyEmail}
                          aria-label={
                            isCopied ? "Email copied" : "Copy email address"
                          }
                          className="editorial-card inline-flex shrink-0 items-center gap-1.5 rounded-[7px] px-2.5 py-1.5 text-[11px] font-medium text-ink-primary transition-colors duration-[var(--dur-fast)] hover:border-vermilion hover:bg-vermilion hover:text-ink-inverse"
                        >
                          {isCopied ? (
                            <Check
                              aria-hidden="true"
                              size={14}
                              strokeWidth={1.75}
                            />
                          ) : (
                            <Copy
                              aria-hidden="true"
                              size={14}
                              strokeWidth={1.75}
                            />
                          )}
                          <span className="hidden sm:inline">
                            {isCopied ? "Copied" : "Copy"}
                          </span>
                        </button>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>

            <p
              translate="no"
              className="meta-label notranslate mt-6 flex items-center gap-2 text-ink-secondary"
            >
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-forest"
              />
              Demak / Yogyakarta, ID · GMT+7
            </p>

            <span role="status" aria-live="polite" className="sr-only">
              {isCopied ? "Email copied to clipboard" : ""}
            </span>
          </ParallaxLayer>

          <ParallaxLayer
            offset={-22}
            disableOnMobile
            className="md:col-span-6 md:col-start-7"
          >
            <ScrollPopCard yOffset={28} initialScale={0.95} amount={0.12}>
              <div className="editorial-card rounded-[12px] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4 border-b border-border-hairline pb-4">
                  <h3 className="text-lg font-semibold text-ink-primary">
                    Guestbook
                  </h3>
                  <span className="meta-label font-semibold text-cobalt">
                    Leave a mark
                  </span>
                </div>

                <div className="pt-5">
                  <GuestbookForm />
                </div>
              </div>
            </ScrollPopCard>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
