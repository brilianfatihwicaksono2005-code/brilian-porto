"use client";

import { useEffect, useRef } from "react";
import { subscribeCosmicScrollFrame } from "@/lib/cosmic-scroll";
import { useMotionEnabled } from "@/lib/motion";

export default function ChapterTransitionOverlay() {
  const motionOn = useMotionEnabled();

  // Transition 1 (01 Intro -> 02 About): Circular Portal & Aperture Ring
  const portalLayerRef = useRef<HTMLDivElement>(null);
  const portalRingRef = useRef<HTMLDivElement>(null);

  // Transition 2 (02 About -> 03 Stack): Atmospheric Mineral Sweep
  const veilLayerRef = useRef<HTMLDivElement>(null);

  // Transition 3 (03 Stack -> 04 Works): Optical Lens Ring & Short Radial Burst
  const lensLayerRef = useRef<HTMLDivElement>(null);
  const lensRingRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);

  // Transition 4 (04 Works -> 05 Exp -> 06 Contact): Warm Pigment Depth Wash
  const crossfadeExpRef = useRef<HTMLDivElement>(null);
  const crossfadeContactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionOn) return;

    const unsubscribe = subscribeCosmicScrollFrame((telemetry) => {
      const [s1, s2, s3, s4, s5] = telemetry.seams;

      // 1. Circular Portal & Hyperspace Warp (Intro -> About)
      const portalLayer = portalLayerRef.current;
      const portalRing = portalRingRef.current;
      if (portalLayer && portalRing) {
        const active = s1.intensity > 0.005;
        portalLayer.style.opacity = active
          ? (s1.intensity * 0.72).toFixed(3)
          : "0";
        portalLayer.style.visibility = active ? "visible" : "hidden";
        if (active) {
          const radius = (s1.progress * 120).toFixed(1);
          portalLayer.style.clipPath = `circle(${radius}% at 50% 50%)`;
          const ringScale = 0.2 + s1.progress * 2.5;
          portalRing.style.transform = `translate3d(-50%, -50%, 0) scale(${ringScale.toFixed(3)})`;
          portalRing.style.opacity = Math.min(1, s1.intensity * 1.1).toFixed(3);
        }
      }

      // 2. Atmospheric Mineral Veil Sweep (About -> Stack)
      const veilLayer = veilLayerRef.current;
      if (veilLayer) {
        const active = s2.intensity > 0.005;
        veilLayer.style.opacity = active ? (s2.intensity * 0.7).toFixed(3) : "0";
        veilLayer.style.visibility = active ? "visible" : "hidden";
        if (active) {
          const offsetY = (0.5 - s2.progress) * 110;
          veilLayer.style.transform = `translate3d(0, ${offsetY.toFixed(2)}%, 0)`;
        }
      }

      // 3. Refractive Orb Lens Zoom (Stack -> Selected Works)
      const lensLayer = lensLayerRef.current;
      const lensRing = lensRingRef.current;
      const burst = burstRef.current;
      if (lensLayer && lensRing && burst) {
        const active = s3.intensity > 0.005;
        lensLayer.style.opacity = active
          ? (s3.intensity * 0.85).toFixed(3)
          : "0";
        lensLayer.style.visibility = active ? "visible" : "hidden";
        if (active) {
          const ringScale = 0.25 + s3.progress * 2.35;
          const burstScale = 0.5 + s3.progress * 1.85;
          const rot = s3.progress * 24;
          lensRing.style.transform = `translate3d(-50%, -50%, 0) scale(${ringScale.toFixed(3)})`;
          burst.style.transform = `translate3d(-50%, -50%, 0) rotate(${rot.toFixed(1)}deg) scale(${burstScale.toFixed(3)})`;
          burst.style.opacity = (s3.intensity * 0.6).toFixed(3);
        }
      }

      // 4A. Chromatic Depth Crossfade (Works -> Experience, Ochre Wash)
      const expLayer = crossfadeExpRef.current;
      if (expLayer) {
        const active = s4.intensity > 0.005;
        expLayer.style.opacity = active
          ? (s4.intensity * 0.36).toFixed(3)
          : "0";
        expLayer.style.visibility = active ? "visible" : "hidden";
        if (active) {
          const dy = (0.5 - s4.progress) * 20;
          expLayer.style.transform = `translate3d(0, ${dy.toFixed(2)}%, 0)`;
        }
      }

      // 4B. Chromatic Depth Crossfade (Experience -> Contact, Vermilion Wash)
      const contactLayer = crossfadeContactRef.current;
      if (contactLayer) {
        const active = s5.intensity > 0.005;
        contactLayer.style.opacity = active
          ? (s5.intensity * 0.36).toFixed(3)
          : "0";
        contactLayer.style.visibility = active ? "visible" : "hidden";
        if (active) {
          const dy = (0.5 - s5.progress) * 20;
          contactLayer.style.transform = `translate3d(0, ${dy.toFixed(2)}%, 0)`;
        }
      }
    });

    return () => {
      unsubscribe();
    };
  }, [motionOn]);

  if (!motionOn) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* T1: Circular Portal Aperture + Pine/Ink Ring (Intro -> About) */}
      <div
        ref={portalLayerRef}
        className="invisible fixed inset-0 opacity-0 will-change-[clip-path,opacity]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 32%, rgb(213 223 216 / 0.36) 66%, rgb(14 90 68 / 0.16) 100%)",
        }}
      >
        <div
          ref={portalRingRef}
          className="fixed left-1/2 top-1/2 size-[min(56vw,440px)] rounded-full border-[1.5px] border-forest/70 will-change-transform"
        />
      </div>

      {/* T2: Atmospheric Blueprint Veil Sweep (About -> Stack) */}
      <div
        ref={veilLayerRef}
        className="invisible fixed inset-[-18%_0] opacity-0 will-change-transform"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgb(225 218 208 / 0.38) 30%, rgb(23 63 157 / 0.14) 54%, rgb(225 218 208 / 0.25) 76%, transparent 100%)",
        }}
      />

      {/* T3: Refractive Orb Lens Ring + Subtle Radial Spokes (Stack -> Works) */}
      <div
        ref={lensLayerRef}
        className="invisible fixed inset-0 opacity-0 will-change-[opacity]"
      >
        <div
          ref={burstRef}
          className="fixed left-1/2 top-1/2 size-[min(78vw,680px)] rounded-full will-change-transform"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, rgb(23 22 20 / 0.11) 0deg 1.5deg, transparent 1.5deg 18deg)",
            WebkitMaskImage:
              "radial-gradient(circle, transparent 26%, black 48%, transparent 72%)",
            maskImage:
              "radial-gradient(circle, transparent 26%, black 48%, transparent 72%)",
          }}
        />
        <div
          ref={lensRingRef}
          className="fixed left-1/2 top-1/2 size-[min(54vw,420px)] rounded-full border-[1.5px] border-cobalt/75 will-change-transform"
        />
      </div>

      {/* T4A: Chromatic Depth Crossfade (Works -> Experience) */}
      <div
        ref={crossfadeExpRef}
        className="invisible fixed inset-[-10%_0] opacity-0 will-change-transform"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgb(184 101 10 / 0.16) 50%, rgb(225 218 208 / 0.25) 72%, transparent 100%)",
        }}
      />

      {/* T4B: Chromatic Depth Crossfade (Experience -> Contact) */}
      <div
        ref={crossfadeContactRef}
        className="invisible fixed inset-[-10%_0] opacity-0 will-change-transform"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgb(214 58 23 / 0.14) 46%, rgb(23 63 157 / 0.14) 70%, transparent 100%)",
        }}
      />
    </div>
  );
}
