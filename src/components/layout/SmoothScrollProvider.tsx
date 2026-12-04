"use client";

import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { useMotionEnabled } from "@/lib/motion";

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const motionOn = useMotionEnabled();

  if (!motionOn) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.9,
      }}
    >
      {children}
    </ReactLenis>
  );
}
