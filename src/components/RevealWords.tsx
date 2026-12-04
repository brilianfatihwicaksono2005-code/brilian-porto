"use client";

import { useMemo, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useMotionEnabled } from "@/lib/motion";

type Segment = {
  text: string;
  accentClass?: string;
};

function tokenizeText(
  text: string,
  highlights: Record<string, string>,
): Segment[] {
  const keys = Object.keys(highlights);
  if (keys.length === 0) {
    return text.split(" ").map((word) => ({ text: word }));
  }

  const pattern = new RegExp(
    `(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "g",
  );
  const parts = text.split(pattern);
  const segments: Segment[] = [];

  for (const part of parts) {
    if (!part) continue;
    const accentClass = highlights[part];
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
  range,
  progress,
}: {
  word: string;
  accentClass?: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block ${accentClass ?? ""}`}
    >
      {word}
    </motion.span>
  );
}

export default function RevealWords({
  text,
  highlights = {},
  className,
}: {
  text: string;
  highlights?: Record<string, string>;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const motionOn = useMotionEnabled();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.86", "end 0.52"],
  });

  const segments = useMemo(
    () => tokenizeText(text, highlights),
    [text, highlights],
  );

  if (!motionOn) {
    return (
      <p className={className}>
        {segments.map((seg, index) => (
          <span key={`${index}-${seg.text}`}>
            <span className={seg.accentClass}>{seg.text}</span>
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
