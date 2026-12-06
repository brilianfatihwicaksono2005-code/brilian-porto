"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, ChevronRight, Layers, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";

type DeckCard = {
  id: string;
  index: string;
  title: string;
  tag: string;
};

const CARDS: DeckCard[] = [
  {
    id: "portrait",
    index: "01",
    title: "Brilian Fatih Wicaksono",
    tag: "FULL-COLOR PORTRAIT",
  },
  {
    id: "academic",
    index: "02",
    title: "Academic & Leadership",
    tag: "UNIVERSITAS GADJAH MADA",
  },
  {
    id: "craft",
    index: "03",
    title: "Engineering Domains",
    tag: "MULTI-STACK BREADTH",
  },
];

export default function InteractivePhotoDeck() {
  const [active, setActive] = useState(0);
  const motionOn = useMotionEnabled();

  function nextCard() {
    setActive((prev) => (prev + 1) % CARDS.length);
  }

  const displayIndex = String(active + 1).padStart(2, "0");

  return (
    <div className="w-full max-w-[26rem] lg:max-w-[min(26rem,48dvh)]">
      <div className="mb-4 flex items-center justify-between gap-4">
        <span translate="no" className="meta-label notranslate font-semibold text-forest">
          IMG {displayIndex}/0{CARDS.length}
        </span>

        <button
          type="button"
          onClick={nextCard}
          aria-label="Show next profile card"
          data-cursor="NEXT"
          translate="no"
          className="editorial-card notranslate group inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-primary transition-colors duration-[var(--dur-fast)] hover:border-forest hover:bg-surface-paper"
        >
          NEXT
          <ChevronRight
            aria-hidden="true"
            size={14}
            strokeWidth={1.75}
            className="transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
          />
        </button>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={nextCard}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            nextCard();
          }
        }}
        aria-label={`Interactive profile card ${displayIndex} of 0${CARDS.length}. Click to cycle.`}
        data-cursor="NEXT"
        className="relative aspect-[4/5] w-full cursor-pointer select-none"
      >
        {CARDS.map((card, i) => {
          const offset = (i - active + CARDS.length) % CARDS.length;
          const isFront = offset === 0;
          const rotate = offset === 0 ? 0 : offset === 1 ? 4 : -3.5;
          const translateY = offset * 10;
          const translateX = offset === 1 ? 10 : offset === 2 ? -8 : 0;
          const scale = 1 - offset * 0.045;
          const zIndex = CARDS.length - offset;

          return (
            <motion.div
              key={card.id}
              animate={{
                rotate,
                x: translateX,
                y: translateY,
                scale,
                opacity: offset === 0 ? 1 : offset === 1 ? 0.94 : 0.86,
              }}
              transition={
                motionOn
                  ? { type: "spring", stiffness: 280, damping: 24 }
                  : { duration: 0 }
              }
              style={{ zIndex }}
              className={cn(
                "absolute inset-0 overflow-hidden rounded-[12px] border border-border-hairline shadow-[0_20px_48px_-12px_rgb(23_22_20/0.22)]",
                !isFront && "pointer-events-none",
              )}
            >
              {card.id === "portrait" ? (
                <div className="flex h-full flex-col bg-surface-paper p-3 text-ink-primary">
                  <div className="relative flex-1 overflow-hidden rounded-[8px]">
                    <Image
                      src="/foto.jpg"
                      alt="Brilian Fatih Wicaksono — full-color portrait"
                      fill
                      sizes="(min-width: 1024px) 36vw, 90vw"
                      quality={100}
                      unoptimized
                      priority
                      className="object-cover object-[50%_22%]"
                    />
                    <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-surface-charcoal/90 px-2.5 py-1 text-ink-inverse">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-emerald-400"
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                        Open for Work
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-1 pt-3">
                    <div>
                      <p
                        translate="no"
                        className="notranslate text-sm font-bold tracking-[-0.01em] text-ink-primary"
                      >
                        Brilian Fatih Wicaksono
                      </p>
                      <p
                        translate="no"
                        className="notranslate mt-0.5 flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted"
                      >
                        <MapPin aria-hidden="true" size={11} strokeWidth={1.75} />
                        Demak / Yogyakarta, ID
                      </p>
                    </div>
                    <span
                      translate="no"
                      className="notranslate rounded-[6px] bg-forest px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-inverse"
                    >
                      01
                    </span>
                  </div>
                </div>
              ) : null}

              {card.id === "academic" ? (
                <div className="flex h-full flex-col justify-between bg-cobalt p-6 text-ink-inverse">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-inverse-soft">
                      02 // ACADEMIC
                    </span>
                    <Award aria-hidden="true" size={20} strokeWidth={1.75} />
                  </div>

                  <div className="space-y-4">
                    <p
                      translate="no"
                      className="notranslate text-3xl font-bold leading-[1.08] tracking-[-0.03em]"
                    >
                      Universitas Gadjah Mada
                    </p>
                    <p className="text-sm leading-relaxed text-ink-inverse/90">
                      <span translate="no" className="notranslate">
                        D-IV Software Engineering Technology (TRPL)
                      </span>
                      , actively building scalable web, mobile, and{" "}
                      <span translate="no" className="notranslate">
                        IoT
                      </span>{" "}
                      software systems.
                    </p>
                    <div className="grid grid-cols-2 gap-3 border-t border-white/25 pt-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-inverse-soft">
                          Current GPA
                        </p>
                        <p
                          translate="no"
                          className="notranslate mt-1 text-xl font-bold text-[#FDE68A]"
                        >
                          3.70 / 4.00
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-inverse-soft">
                          Organization
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                          <span translate="no" className="notranslate">
                            Imagamade
                          </span>{" "}
                          · Head of Talents &amp; Interests
                        </p>
                      </div>
                    </div>
                  </div>

                  <p
                    translate="no"
                    className="notranslate font-mono text-[10px] uppercase tracking-[0.14em] text-ink-inverse-soft"
                  >
                    2024 — PRESENT · YOGYAKARTA
                  </p>
                </div>
              ) : null}

              {card.id === "craft" ? (
                <div className="flex h-full flex-col justify-between bg-forest p-6 text-ink-inverse">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-inverse-soft">
                      03 // DOMAINS
                    </span>
                    <Layers aria-hidden="true" size={20} strokeWidth={1.75} />
                  </div>

                  <div>
                    <p className="text-3xl font-bold leading-[1.08] tracking-[-0.03em]">
                      End-to-End Product Engineering
                    </p>
                    <ul
                      translate="no"
                      className="notranslate mt-5 flex flex-wrap gap-2"
                    >
                      {[
                        "Web Full-Stack",
                        "Mobile Flutter & Android",
                        "IoT Telemetry",
                        "Desktop ACID POS",
                        "Computer Vision",
                        "UI/UX Prototyping",
                      ].map((domain) => (
                        <li
                          key={domain}
                          className="rounded-[6px] bg-surface-paper px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-primary"
                        >
                          {domain}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-inverse-soft">
                    SEMESTER 2–5 SHIPPED WORK +{" "}
                    <span translate="no" className="notranslate">
                      CVAT
                    </span>{" "}
                    CONTRACT
                  </p>
                </div>
              ) : null}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
