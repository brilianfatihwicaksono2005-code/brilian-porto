"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Mail } from "lucide-react";
import GuestbookForm from "./GuestbookForm";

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
    <section id="contact" className="scroll-mt-24 border-t border-line">
      <div className="container-shell section-y">
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-[3.5vw]">
          <div className="md:col-span-5">
            <p className="meta-label">05 // Contact</p>
            <h2 className="mt-4 max-w-[18ch] text-balance text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.2] tracking-[-0.02em] text-alabaster-100">
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-4 max-w-[42ch] text-sm leading-[1.65] text-alabaster-300">
              Open to software engineering roles, full-stack work, and system
              architecture challenges. The fastest way to reach me is email.
            </p>

            <ul className="mt-10 border-t border-line">
              {links.map(({ label, value, href, icon: Icon }) => {
                const external = href.startsWith("http");
                const isEmail = label === "Email";

                return (
                  <li key={label} className="border-b border-line">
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
                          strokeWidth={1.5}
                          className="shrink-0 text-alabaster-500 transition-colors duration-[var(--dur-fast)] group-hover:text-mineral-300"
                        />

                        <span className="flex min-w-0 flex-1 items-baseline justify-between gap-4">
                          <span className="text-sm text-alabaster-100">
                            {label}
                          </span>
                          <span className="min-w-0 truncate text-right font-mono text-[11px] text-alabaster-500 transition-colors duration-[var(--dur-fast)] group-hover:text-alabaster-300">
                            {value}
                          </span>
                        </span>

                        <ArrowUpRight
                          aria-hidden="true"
                          size={15}
                          strokeWidth={1.5}
                          className="shrink-0 text-alabaster-500 transition-[transform,color] duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mineral-300"
                        />
                      </a>

                      {isEmail ? (
                        <button
                          type="button"
                          onClick={copyEmail}
                          aria-label={
                            isCopied ? "Email copied" : "Copy email address"
                          }
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-[6px] px-2 py-1.5 text-[11px] text-alabaster-500 transition-colors duration-[var(--dur-fast)] hover:bg-obsidian-900 hover:text-alabaster-100"
                        >
                          {isCopied ? (
                            <Check
                              aria-hidden="true"
                              size={14}
                              strokeWidth={1.5}
                            />
                          ) : (
                            <Copy
                              aria-hidden="true"
                              size={14}
                              strokeWidth={1.5}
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

            <p className="meta-label mt-6 flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-mineral-500"
              />
              Demak, ID · GMT+7
            </p>

            <span role="status" aria-live="polite" className="sr-only">
              {isCopied ? "Email copied to clipboard" : ""}
            </span>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <div className="rounded-[8px] border border-line bg-obsidian-900/50 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                <h3 className="text-lg font-normal text-alabaster-100">
                  Guestbook
                </h3>
                <span className="meta-label">Leave a mark</span>
              </div>

              <div className="pt-5">
                <GuestbookForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
