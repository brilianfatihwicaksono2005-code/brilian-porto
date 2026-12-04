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

    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`,
    );
  }

  return (
    <Tag
      onPointerMove={handlePointerMove}
      className={cn("group pointer-sheen relative", className)}
    >
      <span aria-hidden="true" className="pointer-sheen-surface" />
      <span aria-hidden="true" className="pointer-sheen-border" />
      {children}
    </Tag>
  );
}
