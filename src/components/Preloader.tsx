"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useMotionEnabled } from "@/lib/motion";

const SESSION_KEY = "bfw-preloader-v3";

export default function Preloader() {
  const motionOn = useMotionEnabled();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!motionOn) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // sessionStorage unavailable
    }

    const start = performance.now();
    const duration = 760;
    let raf = 0;
    let closeTimer = 0;

    const showFrame = requestAnimationFrame(() => {
      setVisible(true);
    });

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => setVisible(false), 120);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(showFrame);
      cancelAnimationFrame(raf);
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, [motionOn]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-100%",
            transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-surface-charcoal p-6 text-ink-inverse sm:p-10"
        >
          <div translate="no" className="notranslate flex items-center justify-between gap-4">
            <span className="meta-label text-ink-inverse">
              INITIALISING {"//"} BRILIAN
            </span>
            <span className="meta-label text-vermilion">STUDIO ARCHIVE</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-mono text-[clamp(3.25rem,11vw,7.5rem)] font-bold leading-none tracking-[-0.04em] tabular-nums text-ink-inverse">
                {String(progress).padStart(3, "0")}
              </p>
              <span className="meta-label text-ink-inverse-soft">
                3D EDITORIAL STAGE
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full w-full origin-left bg-vermilion transition-transform duration-75"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
