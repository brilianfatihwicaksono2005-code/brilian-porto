"use client";

import { useEffect, useState } from "react";

export const CHAPTERS = [
  {
    id: "top",
    label: "Intro",
    number: "01",
    colorClass: "bg-vermilion",
    textColorClass: "text-vermilion",
  },
  {
    id: "about",
    label: "About",
    number: "02",
    colorClass: "bg-forest",
    textColorClass: "text-forest",
  },
  {
    id: "stack",
    label: "Stack",
    number: "03",
    colorClass: "bg-cobalt",
    textColorClass: "text-cobalt",
  },
  {
    id: "work",
    label: "Works",
    number: "04",
    colorClass: "bg-plum",
    textColorClass: "text-plum",
  },
  {
    id: "experience",
    label: "Experience",
    number: "05",
    colorClass: "bg-ochre",
    textColorClass: "text-ochre",
  },
  {
    id: "contact",
    label: "Contact",
    number: "06",
    colorClass: "bg-vermilion",
    textColorClass: "text-vermilion",
  },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

export type SeamTelemetry = {
  progress: number;
  intensity: number;
};

export type CosmicScrollTelemetry = {
  scrollY: number;
  maxScroll: number;
  globalProgress: number;
  chapterFloat: number;
  activeId: ChapterId;
  seams: [
    SeamTelemetry,
    SeamTelemetry,
    SeamTelemetry,
    SeamTelemetry,
    SeamTelemetry,
  ];
};

type SectionRect = {
  id: ChapterId;
  top: number;
  height: number;
};

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

const telemetry: CosmicScrollTelemetry = {
  scrollY: 0,
  maxScroll: 1,
  globalProgress: 0,
  chapterFloat: 0,
  activeId: "top",
  seams: [
    { progress: 0, intensity: 0 },
    { progress: 0, intensity: 0 },
    { progress: 0, intensity: 0 },
    { progress: 0, intensity: 0 },
    { progress: 0, intensity: 0 },
  ],
};

export const cosmicPointer = {
  x: 0,
  y: 0,
  normX: 0,
  normY: 0,
  active: false,
};

let sectionRects: SectionRect[] = [];
let viewportHeight = 900;
let initialized = false;
let pointerInitialized = false;

const chapterListeners = new Set<() => void>();
const frameListeners = new Set<(state: CosmicScrollTelemetry) => void>();

function measureSections() {
  if (typeof window === "undefined") return;
  viewportHeight = Math.max(320, window.innerHeight);
  const docHeight = Math.max(
    viewportHeight + 1,
    document.documentElement.scrollHeight,
  );
  telemetry.maxScroll = Math.max(1, docHeight - viewportHeight);

  const nextRects: SectionRect[] = [];
  const sy = window.scrollY;

  for (const chapter of CHAPTERS) {
    const el = document.getElementById(chapter.id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    nextRects.push({
      id: chapter.id,
      top: rect.top + sy,
      height: Math.max(240, rect.height),
    });
  }

  if (nextRects.length > 0) {
    sectionRects = nextRects;
  }
}

function recomputeScroll() {
  if (typeof window === "undefined") return;
  if (sectionRects.length === 0) measureSections();

  const sy = window.scrollY;
  const maxScroll = telemetry.maxScroll;
  telemetry.scrollY = sy;
  telemetry.globalProgress = clamp01(sy / maxScroll);

  const rects = sectionRects;
  if (rects.length < CHAPTERS.length) return;

  const anchors = rects.map((r, index) =>
    index === 0 ? 0 : Math.min(maxScroll, Math.max(0, r.top - 96)),
  );

  let cFloat = 0;
  for (let i = 0; i < anchors.length - 1; i += 1) {
    const start = anchors[i];
    const end = Math.max(start + 1, anchors[i + 1]);
    if (sy >= end) {
      cFloat = i + 1;
    } else if (sy > start) {
      cFloat = i + (sy - start) / (end - start);
      break;
    } else {
      break;
    }
  }
  telemetry.chapterFloat = cFloat;

  const sampleY = sy + viewportHeight * 0.42;
  let nextActive: ChapterId = rects[0].id;
  for (const rect of rects) {
    if (sampleY >= rect.top) {
      nextActive = rect.id;
    }
  }
  if (sy >= maxScroll - 28) {
    nextActive = rects[rects.length - 1].id;
  }

  if (telemetry.activeId !== nextActive) {
    telemetry.activeId = nextActive;
    for (const listener of chapterListeners) listener();
  }

  const bottomFade = clamp01((maxScroll - sy) / 64);

  for (let i = 1; i < rects.length; i += 1) {
    const prev = rects[i - 1];
    const curr = rects[i];
    const band = Math.max(
      140,
      Math.min(viewportHeight * 0.38, prev.height * 0.42, curr.height * 0.42),
    );
    const centerScroll = curr.top - viewportHeight * 0.5;
    const startScroll = centerScroll - band * 0.5;
    const raw = clamp01((sy - startScroll) / band);

    let intensity = raw > 0 && raw < 1 ? Math.sin(raw * Math.PI) : 0;
    if (i === rects.length - 1 && maxScroll - sy < 64) {
      intensity *= bottomFade;
    }

    const slot = telemetry.seams[i - 1];
    if (slot) {
      slot.progress = raw;
      slot.intensity = intensity;
    }
  }

  for (const listener of frameListeners) {
    listener(telemetry);
  }
}

function ensureScrollTracking() {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;

  measureSections();
  recomputeScroll();

  let measureScheduled = false;
  const scheduleMeasure = () => {
    if (measureScheduled) return;
    measureScheduled = true;
    requestAnimationFrame(() => {
      measureScheduled = false;
      measureSections();
      recomputeScroll();
    });
  };

  window.addEventListener("scroll", recomputeScroll, { passive: true });
  window.addEventListener("resize", scheduleMeasure, { passive: true });

  const ro = new ResizeObserver(scheduleMeasure);
  ro.observe(document.body);

  document.fonts?.ready.then(scheduleMeasure).catch(() => {});
}

export function ensurePointerTracking() {
  if (typeof window === "undefined" || pointerInitialized) return;
  pointerInitialized = true;

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") {
      cosmicPointer.active = false;
      return;
    }
    cosmicPointer.x = event.clientX;
    cosmicPointer.y = event.clientY;
    cosmicPointer.normX =
      (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    cosmicPointer.normY = -(
      (event.clientY / Math.max(1, window.innerHeight)) * 2 -
      1
    );
    cosmicPointer.active = true;
  };

  const onMouseLeave = () => {
    cosmicPointer.active = false;
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", onMouseLeave, {
    passive: true,
  });
}

export function getCosmicScrollTelemetry(): CosmicScrollTelemetry {
  ensureScrollTracking();
  return telemetry;
}

export function subscribeCosmicScrollFrame(
  cb: (state: CosmicScrollTelemetry) => void,
) {
  ensureScrollTracking();
  frameListeners.add(cb);
  cb(telemetry);
  return () => {
    frameListeners.delete(cb);
  };
}

export function scrollToChapter(
  lenis:
    | {
        scrollTo: (
          target: HTMLElement,
          opts?: { offset?: number; duration?: number },
        ) => void;
      }
    | undefined,
  motionOn: boolean,
  id: string,
) {
  const target = document.getElementById(id);
  if (!target) return;

  if (lenis && motionOn) {
    lenis.scrollTo(target, { offset: -72, duration: 1.15 });
    return;
  }

  target.scrollIntoView({
    behavior: motionOn ? "smooth" : "auto",
    block: "start",
  });
}

export function useActiveChapter(): ChapterId {
  const [active, setActive] = useState<ChapterId>("top");

  useEffect(() => {
    ensureScrollTracking();
    const sync = () => setActive(telemetry.activeId);
    const frameId = requestAnimationFrame(sync);
    chapterListeners.add(sync);

    return () => {
      cancelAnimationFrame(frameId);
      chapterListeners.delete(sync);
    };
  }, []);

  return active;
}
