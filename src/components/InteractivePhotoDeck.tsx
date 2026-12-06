"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Award, ChevronRight, Layers, MapPin } from "lucide-react";
import { motion, useMotionValueEvent, type MotionValue } from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";
import { useAboutDeckScroll } from "./AboutScrollStage";

type DeckCard = {
  id: string;
  index: string;
  title: string;
  tag: string;
};

type FlipState = {
  active: number;
  outgoing: number | null;
  direction: 1 | -1;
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

function resolveScrollStep(progress: number, current: number): number {
  if (progress >= 0.74) return 2;
  if (progress < 0.44) return 0;
  if (current === 2 && progress >= 0.7) return 2;
  if (current === 0 && progress < 0.48) return 0;
  return 1;
}

function DeckScrollSync({
  progress,
  onStepChange,
}: {
  progress: MotionValue<number>;
  onStepChange: (nextStep: number, direction: 1 | -1) => void;
}) {
  const stepRef = useRef(0);

  useMotionValueEvent(progress, "change", (latest) => {
    const nextStep = resolveScrollStep(latest, stepRef.current);
    if (nextStep !== stepRef.current) {
      const direction: 1 | -1 = nextStep > stepRef.current ? 1 : -1;
      stepRef.current = nextStep;
      onStepChange(nextStep, direction);
    }
  });

  return null;
}

export default function InteractivePhotoDeck() {
  const [flip, setFlip] = useState<FlipState>({
    active: 0,
    outgoing: null,
    direction: 1,
  });
  const activeRef = useRef(0);
  const outgoingTimerRef = useRef<number | null>(null);
  const motionOn = useMotionEnabled();
  const deckScrollProgress = useAboutDeckScroll();

  useEffect(() => {
    return () => {
      if (outgoingTimerRef.current !== null) {
        window.clearTimeout(outgoingTimerRef.current);
      }
    };
  }, []);

  const flipTo = useCallback(
    (targetIndex: number, direction: 1 | -1) => {
      if (targetIndex === activeRef.current) return;
      const prev = activeRef.current;
      activeRef.current = targetIndex;

      if (outgoingTimerRef.current !== null) {
        window.clearTimeout(outgoingTimerRef.current);
        outgoingTimerRef.current = null;
      }

      if (!motionOn) {
        setFlip({ active: targetIndex, outgoing: null, direction });
        return;
      }

      setFlip({ active: targetIndex, outgoing: prev, direction });
      outgoingTimerRef.current = window.setTimeout(() => {
        outgoingTimerRef.current = null;
        setFlip((current) =>
          current.outgoing === prev ? { ...current, outgoing: null } : current,
        );
      }, 220);
    },
    [motionOn],
  );

  function nextCard() {
    flipTo((activeRef.current + 1) % CARDS.length, 1);
  }

  const displayIndex = String(flip.active + 1).padStart(2, "0");

  return (
    <div className="w-full max-w-[min(22rem,88vw)] sm:max-w-[25rem] lg:max-w-[min(25rem,45dvh)]">
      {motionOn && deckScrollProgress ? (
        <DeckScrollSync progress={deckScrollProgress} onStepChange={flipTo} />
      ) : null}

      <div className="mb-3 flex items-center justify-between gap-4 sm:mb-4">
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
        aria-label={`Interactive profile card ${displayIndex} of 0${CARDS.length}. Scroll or click to flip.`}
        data-cursor="NEXT"
        className="relative aspect-[4/5] w-full cursor-pointer select-none"
      >
        {CARDS.map((card, i) => {
          const offset = (i - flip.active + CARDS.length) % CARDS.length;
          const isFront = offset === 0;
          const isOutgoing = motionOn && flip.outgoing === i && !isFront;

          const rotateZ = isOutgoing
            ? flip.direction > 0
              ? 10
              : -10
            : offset === 0
              ? 0
              : offset === 1
                ? 4
                : -3.5;
          const rotateY = isOutgoing ? (flip.direction > 0 ? -48 : 48) : 0;
          const translateY = isOutgoing ? -14 : offset * 10;
          const translateX = isOutgoing
            ? flip.direction > 0
              ? "22%"
              : "-22%"
            : offset === 1
              ? "2.5%"
              : offset === 2
                ? "-2%"
                : "0%";
          const scale = isOutgoing ? 0.97 : 1 - offset * 0.045;
          const opacity = isOutgoing
            ? 0.98
            : offset === 0
              ? 1
              : offset === 1
                ? 0.94
                : 0.86;
          const zIndex = isOutgoing ? CARDS.length + 4 : CARDS.length - offset;

          return (
            <motion.div
              key={card.id}
              animate={{
                rotate: rotateZ,
                rotateY,
                x: translateX,
                y: translateY,
                scale,
                opacity,
              }}
              transition={
                motionOn
                  ? isOutgoing
                    ? { type: "spring", stiffness: 360, damping: 28 }
                    : { type: "spring", stiffness: 280, damping: 24 }
                  : { duration: 0 }
              }
              style={{
                zIndex,
                transformPerspective: 1200,
              }}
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
                <div className="flex h-full flex-col justify-between bg-cobalt p-4 text-ink-inverse sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-inverse-soft sm:text-[11px]">
                      02 {"//"} ACADEMIC
                    </span>
                    <Award aria-hidden="true" size={18} strokeWidth={1.75} />
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    <p
                      translate="no"
                      className="notranslate text-2xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-3xl"
                    >
                      Universitas Gadjah Mada
                    </p>
                    <p className="text-xs leading-relaxed text-ink-inverse/90 sm:text-sm">
                      <span translate="no" className="notranslate">
                        D-IV Software Engineering Technology (TRPL)
                      </span>
                      , actively building scalable web, mobile, and{" "}
                      <span translate="no" className="notranslate">
                        IoT
                      </span>{" "}
                      software systems.
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 border-t border-white/25 pt-3 sm:gap-3 sm:pt-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-inverse-soft">
                          Current GPA
                        </p>
                        <p
                          translate="no"
                          className="notranslate mt-1 text-lg font-bold text-[#FDE68A] sm:text-xl"
                        >
                          3.70 / 4.00
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-inverse-soft">
                          Organization
                        </p>
                        <p className="mt-1 text-xs font-semibold sm:text-sm">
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
                <div className="flex h-full flex-col justify-between bg-forest p-4 text-ink-inverse sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-inverse-soft sm:text-[11px]">
                      03 {"//"} DOMAINS
                    </span>
                    <Layers aria-hidden="true" size={18} strokeWidth={1.75} />
                  </div>

                  <div>
                    <p className="text-2xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-3xl">
                      End-to-End Product Engineering
                    </p>
                    <ul
                      translate="no"
                      className="notranslate mt-3.5 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2"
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
                          className="rounded-[6px] bg-surface-paper px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-primary sm:px-2.5 sm:py-1.5 sm:tracking-[0.08em]"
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
