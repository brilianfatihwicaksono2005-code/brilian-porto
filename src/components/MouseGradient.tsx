"use client";

import { useEffect, useRef } from "react";
import {
  cosmicPointer,
  ensurePointerTracking,
  getCosmicScrollTelemetry,
} from "@/lib/cosmic-scroll";
import { useMotionEnabled } from "@/lib/motion";
import { useFinePointer } from "@/lib/use-media-query";

const GRADIENT_LERP = 0.085;

const CHAPTER_WASHES = [
  {
    id: "intro",
    background:
      "radial-gradient(circle at 50% 50%, rgb(214 58 23 / 0.22) 0%, rgb(230 162 124 / 0.14) 36%, rgb(23 63 157 / 0.05) 64%, transparent 78%)",
  },
  {
    id: "about",
    background:
      "radial-gradient(circle at 50% 50%, rgb(14 90 68 / 0.20) 0%, rgb(156 188 172 / 0.14) 38%, rgb(214 58 23 / 0.04) 66%, transparent 78%)",
  },
  {
    id: "stack",
    background:
      "radial-gradient(circle at 50% 50%, rgb(23 63 157 / 0.20) 0%, rgb(120 148 212 / 0.13) 38%, rgb(184 101 10 / 0.04) 66%, transparent 78%)",
  },
  {
    id: "work",
    background:
      "radial-gradient(circle at 50% 50%, rgb(107 35 54 / 0.20) 0%, rgb(214 58 23 / 0.12) 38%, rgb(23 63 157 / 0.05) 66%, transparent 78%)",
  },
  {
    id: "experience",
    background:
      "radial-gradient(circle at 50% 50%, rgb(184 101 10 / 0.22) 0%, rgb(222 162 92 / 0.13) 38%, rgb(214 58 23 / 0.05) 66%, transparent 78%)",
  },
  {
    id: "contact",
    background:
      "radial-gradient(circle at 50% 50%, rgb(214 58 23 / 0.21) 0%, rgb(23 63 157 / 0.12) 40%, rgb(184 101 10 / 0.05) 66%, transparent 78%)",
  },
] as const;

export default function MouseGradient() {
  const motionOn = useMotionEnabled();
  const finePointer = useFinePointer();
  const active = motionOn && finePointer;

  const orbRef = useRef<HTMLDivElement>(null);
  const washRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!active) return;

    ensurePointerTracking();

    let mounted = true;
    let pointerInside = cosmicPointer.active;
    let targetX = cosmicPointer.active
      ? cosmicPointer.x
      : window.innerWidth * 0.52;
    let targetY = cosmicPointer.active
      ? cosmicPointer.y
      : window.innerHeight * 0.42;
    let currentX = targetX;
    let currentY = targetY;
    let currentScale = 1;
    let currentOpacity = pointerInside ? 1 : 0.72;
    let lastTime = performance.now();
    let rafId = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      pointerInside = true;
    };

    const onPointerLeave = () => {
      pointerInside = false;
    };

    const tick = (now: number) => {
      if (!mounted) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const orb = orbRef.current;
      if (orb) {
        const alpha = 1 - Math.pow(1 - GRADIENT_LERP, dt * 60);
        currentX += (targetX - currentX) * alpha;
        currentY += (targetY - currentY) * alpha;

        const speed = Math.hypot(targetX - currentX, targetY - currentY);
        const desiredScale = 1 + Math.min(speed * 0.0014, 0.16);
        currentScale += (desiredScale - currentScale) * Math.min(1, dt * 10);

        const desiredOpacity = pointerInside ? 1 : 0.55;
        currentOpacity += (desiredOpacity - currentOpacity) * Math.min(1, dt * 6);

        orb.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;
        orb.style.opacity = currentOpacity.toFixed(3);

        // Smoothly crossfade pre-rendered pigment washes per chapter
        const telemetry = getCosmicScrollTelemetry();
        const maxIdx = CHAPTER_WASHES.length - 1;
        const cFloat = Math.max(0, Math.min(maxIdx, telemetry.chapterFloat));
        const baseIdx = Math.min(maxIdx - 1, Math.floor(cFloat));
        const blend = cFloat - baseIdx;

        for (let i = 0; i < CHAPTER_WASHES.length; i += 1) {
          const el = washRefs.current[i];
          if (!el) continue;

          let weight = 0;
          if (i === baseIdx) weight = 1 - blend;
          else if (i === baseIdx + 1) weight = blend;

          if (weight > 0.005) {
            el.style.visibility = "visible";
            el.style.opacity = weight.toFixed(3);
          } else {
            el.style.visibility = "hidden";
            el.style.opacity = "0";
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave, {
      passive: true,
    });
    window.addEventListener("blur", onPointerLeave);

    rafId = requestAnimationFrame(tick);

    return () => {
      mounted = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        onPointerLeave,
      );
      window.removeEventListener("blur", onPointerLeave);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[15] overflow-hidden"
    >
      <div
        ref={orbRef}
        className="fixed left-0 top-0 size-[min(86vw,860px)] rounded-full will-change-transform"
      >
        {CHAPTER_WASHES.map((wash, index) => (
          <span
            key={wash.id}
            ref={(node) => {
              washRefs.current[index] = node;
            }}
            className="absolute inset-0 rounded-full"
            style={{
              background: wash.background,
              opacity: index === 0 ? 1 : 0,
              visibility: index === 0 ? "visible" : "hidden",
            }}
          />
        ))}
      </div>
    </div>
  );
}
