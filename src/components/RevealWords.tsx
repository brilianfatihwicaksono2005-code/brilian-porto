"use client";

import { useMemo, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/motion";

type Segment = {
  text: string;
  accentClass?: string;
  noTranslate?: boolean;
};

function tokenizeText(
  text: string,
  highlights: Record<string, string>,
  protectedTerms: string[],
): Segment[] {
  const tokenSet = new Set<string>([
    ...Object.keys(highlights),
    ...protectedTerms,
  ]);
  const keys = Array.from(tokenSet).sort((a, b) => b.length - a.length);

  if (keys.length === 0) {
    return text.split(/\s+/).map((word) => ({ text: word }));
  }

  const protectedSet = new Set(protectedTerms);
  const pattern = new RegExp(
    `(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "g",
  );
  const parts = text.split(pattern);
  const segments: Segment[] = [];

  for (const part of parts) {
    if (!part) continue;
    const accentClass = highlights[part];
    const isProtected = protectedSet.has(part);

    if (isProtected) {
      // Keep multi-word proper nouns / technical names intact as one untranslatable unit
      segments.push({
        text: part.trim(),
        accentClass,
        noTranslate: true,
      });
      continue;
    }

    const words = part.trim().split(/\s+/);
    for (const w of words) {
      if (w) segments.push({ text: w, accentClass });
    }
  }
  return segments;
}

function Word({
  word,
  accentClass,
  noTranslate,
  range,
  progress,
}: {
  word: string;
  accentClass?: string;
  noTranslate?: boolean;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.48, 1]);

  return (
    <motion.span
      style={{ opacity }}
      translate={noTranslate ? "no" : undefined}
      className={cn(noTranslate && "notranslate", accentClass)}
    >
      {word}
    </motion.span>
  );
}

export default function RevealWords({
  text,
  highlights = {},
  protectedTerms = [],
  className,
}: {
  text: string;
  highlights?: Record<string, string>;
  protectedTerms?: string[];
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const motionOn = useMotionEnabled();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.94", "start 0.56"],
  });

  const segments = useMemo(
    () => tokenizeText(text, highlights, protectedTerms),
    [text, highlights, protectedTerms],
  );

  if (!motionOn) {
    return (
      <p className={className}>
        {segments.map((seg, index) => (
          <span key={`${index}-${seg.text}`}>
            <span
              translate={seg.noTranslate ? "no" : undefined}
              className={cn(seg.noTranslate && "notranslate", seg.accentClass)}
            >
              {seg.text}
            </span>
            {index < segments.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p ref={containerRef} className={className}>
      {segments.map((seg, index) => {
        const start = index / segments.length;
        const end = start + 1 / segments.length;

        return (
          <span key={`${index}-${seg.text}`}>
            <Word
              word={seg.text}
              accentClass={seg.accentClass}
              noTranslate={seg.noTranslate}
              range={[start, end]}
              progress={scrollYProgress}
            />
            {index < segments.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
