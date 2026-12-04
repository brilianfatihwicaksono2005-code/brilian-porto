"use client";

import { useEffect, useRef } from "react";
import { useMotionEnabled } from "@/lib/motion";

export default function ProjectPreviewVideo({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const motionOn = useMotionEnabled();

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;

    if (!motionOn) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void video.play().catch(() => undefined);
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(wrap);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [motionOn]);

  function handleEnter() {
    if (!motionOn) return;
    void videoRef.current?.play().catch(() => undefined);
  }

  return (
    <div ref={wrapRef} className={className} onPointerEnter={handleEnter}>
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Project preview video"
        className="h-full w-full object-cover"
      />
    </div>
  );
}