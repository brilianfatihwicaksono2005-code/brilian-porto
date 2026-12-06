"use client";

import { useEffect, useRef } from "react";
import { cosmicPointer, ensurePointerTracking } from "@/lib/cosmic-scroll";
import { useMotionEnabled } from "@/lib/motion";
import { useFinePointer } from "@/lib/use-media-query";

const RING_LERP = 0.14;
const MAX_MAGNETIC = 5;

function clampMagnetic(value: number) {
  return Math.max(-MAX_MAGNETIC, Math.min(MAX_MAGNETIC, value));
}

export default function CosmicCursor() {
  const motionOn = useMotionEnabled();
  const finePointer = useFinePointer();
  const active = motionOn && finePointer;

  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringWrapRef = useRef<HTMLDivElement>(null);
  const ringShapeRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!active) {
      html.classList.remove("has-cosmic-cursor");
      return;
    }

    ensurePointerTracking();

    let mounted = true;
    let pointerVisible = cosmicPointer.active;
    let targetX = cosmicPointer.x || window.innerWidth * 0.5;
    let targetY = cosmicPointer.y || window.innerHeight * 0.5;
    let ringX = targetX;
    let ringY = targetY;
    let lastAngle = 0;
    let currentScale = 1;
    let isPressed = false;
    let isHovering = false;
    let isTextInput = false;
    let cursorLabel = "";

    let magneticEl: HTMLElement | null = null;
    let magneticRect: DOMRect | null = null;
    let lastTime = performance.now();
    let rafId = 0;

    if (pointerVisible) {
      html.classList.add("has-cosmic-cursor");
    }

    const clearMagnetic = () => {
      if (magneticEl) {
        magneticEl.style.translate = "";
        magneticEl = null;
        magneticRect = null;
      }
    };

    const inspectTarget = (rawTarget: EventTarget | null) => {
      if (!(rawTarget instanceof Element)) {
        isHovering = false;
        isTextInput = false;
        cursorLabel = "";
        clearMagnetic();
        return;
      }

      isTextInput = rawTarget.matches("input, textarea, select");
      const labeledEl = rawTarget.closest<HTMLElement>("[data-cursor]");
      const interactiveEl = rawTarget.closest<HTMLElement>(
        'a, button, [role="button"], [role="tab"], [data-cursor]',
      );

      cursorLabel = labeledEl?.getAttribute("data-cursor")?.trim() ?? "";
      isHovering = Boolean(interactiveEl);

      const candidate = rawTarget.closest<HTMLElement>("a, button");
      if (
        candidate &&
        !candidate.closest(".magnetic-inner") &&
        !candidate.hasAttribute("data-no-magnetic")
      ) {
        if (candidate !== magneticEl) {
          clearMagnetic();
          const rect = candidate.getBoundingClientRect();
          if (rect.width <= 260 && rect.height <= 80 && rect.width > 0) {
            magneticEl = candidate;
            magneticRect = rect;
          }
        }
      } else {
        clearMagnetic();
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        pointerVisible = false;
        html.classList.remove("has-cosmic-cursor");
        clearMagnetic();
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;

      if (!pointerVisible) {
        pointerVisible = true;
        ringX = targetX;
        ringY = targetY;
        html.classList.add("has-cosmic-cursor");
      }

      inspectTarget(event.target);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      isPressed = true;
    };

    const onPointerUp = () => {
      isPressed = false;
    };

    const onPointerLeave = () => {
      pointerVisible = false;
      isHovering = false;
      isTextInput = false;
      cursorLabel = "";
      isPressed = false;
      html.classList.remove("has-cosmic-cursor");
      clearMagnetic();
    };

    const tick = (now: number) => {
      if (!mounted) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const container = containerRef.current;
      const dot = dotRef.current;
      const ringWrap = ringWrapRef.current;
      const ringShape = ringShapeRef.current;
      const labelEl = labelRef.current;

      if (container && dot && ringWrap && ringShape && labelEl) {
        container.style.opacity = pointerVisible ? "1" : "0";

        if (pointerVisible) {
          const hasLabel = cursorLabel.length > 0;
          const dotScale = isPressed ? 0.8 : hasLabel ? 0.25 : isHovering ? 0.75 : 1;
          dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
          dot.style.opacity = hasLabel ? "0.2" : "1";

          const alpha = 1 - Math.pow(1 - RING_LERP, dt * 60);
          ringX += (targetX - ringX) * alpha;
          ringY += (targetY - ringY) * alpha;

          const dx = targetX - ringX;
          const dy = targetY - ringY;
          const dist = Math.hypot(dx, dy);

          if (dist > 0.75) {
            lastAngle = Math.atan2(dy, dx) * (180 / Math.PI);
          }

          const desiredScale = isPressed
            ? 0.85
            : isTextInput
              ? 0.68
              : hasLabel
                ? 2.05
                : isHovering
                  ? 1.65
                  : 1;
          currentScale += (desiredScale - currentScale) * Math.min(1, dt * 16);

          const stretch = hasLabel ? 0 : Math.min(dist * 0.0075, 0.38);
          const scaleX = currentScale * (1 + stretch);
          const scaleY = currentScale * (1 - stretch * 0.42);

          ringWrap.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
          ringShape.style.transform = `rotate(${lastAngle.toFixed(1)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;

          if (labelEl.textContent !== cursorLabel) {
            labelEl.textContent = cursorLabel;
          }
          labelEl.style.opacity = hasLabel ? "1" : "0";

          if (magneticEl && magneticRect) {
            const cx = magneticRect.left + magneticRect.width * 0.5;
            const cy = magneticRect.top + magneticRect.height * 0.5;
            const mx = clampMagnetic(
              ((targetX - cx) / (magneticRect.width * 0.5)) * MAX_MAGNETIC,
            );
            const my = clampMagnetic(
              ((targetY - cy) / (magneticRect.height * 0.5)) * MAX_MAGNETIC,
            );
            magneticEl.style.translate = `${mx.toFixed(2)}px ${my.toFixed(2)}px`;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", clearMagnetic, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    rafId = requestAnimationFrame(tick);

    return () => {
      mounted = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", clearMagnetic);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      html.classList.remove("has-cosmic-cursor");
      clearMagnetic();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] text-white opacity-0 mix-blend-difference"
    >
      {/* Inner Precision Dot (lerp: 1) */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 size-[5px] rounded-full bg-white will-change-transform"
      />

      {/* Outer Elastic Hairline Ring (lerp: 0.14) + Unrotated Micro-Label */}
      <div
        ref={ringWrapRef}
        className="fixed left-0 top-0 flex size-[30px] items-center justify-center will-change-transform"
      >
        <span
          ref={ringShapeRef}
          className="block size-full rounded-full border border-white will-change-transform"
        />
        <span
          ref={labelRef}
          translate="no"
          className="notranslate pointer-events-none absolute font-mono text-[8.5px] font-bold uppercase tracking-[0.16em] text-white opacity-0"
        />
      </div>
    </div>
  );
}
