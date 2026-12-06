"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const MAX_OFFSET = 5;

function clamp(value: number) {
  return Math.max(-1, Math.min(1, value));
}

export default function MagneticCTA({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const innerRef = useRef<HTMLSpanElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse") return;

    const inner = innerRef.current;
    if (!inner) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    inner.style.setProperty("--tx", `${clamp(dx) * MAX_OFFSET}px`);
    inner.style.setProperty("--ty", `${clamp(dy) * MAX_OFFSET}px`);
  }

  function reset() {
    const inner = innerRef.current;
    if (!inner) return;

    inner.style.setProperty("--tx", "0px");
    inner.style.setProperty("--ty", "0px");
  }

  return (
    <span
      className={cn("inline-flex", className)}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      <span
        ref={innerRef}
        className="magnetic-inner inline-flex w-full will-change-transform"
      >
        {children}
      </span>
    </span>
  );
}
