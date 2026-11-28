"use client";

import type { ElementType, PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface PointerSheenProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

export default function PointerSheenCard({
  children,
  className,
  as: Tag = "div",
}: PointerSheenProps) {
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    event.currentTarget.style.setProperty("--mx", `${x}px`);
    event.currentTarget.style.setProperty("--my", `${y}px`);
  }

  return (
    <Tag
      onPointerMove={handlePointerMove}
      className={cn("group relative", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-[var(--dur-base)] ease-[var(--ease-fluid)] group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--color-mineral-500) 8%, transparent), transparent 70%)",
        }}
      />
      {children}
    </Tag>
  );
}
