"use client";

import { AnimatePresence, motion } from "motion/react";
import type { GuestbookEntry } from "@/lib/guestbook";
import { useMotionEnabled } from "@/lib/motion";

function formatRelativeTime(input: string): string {
  const then = new Date(input).getTime();
  if (Number.isNaN(then)) return "";

  const seconds = Math.floor((Date.now() - then) / 1000);

  if (seconds < 45) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${Math.max(minutes, 1)}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;

  return `${Math.floor(months / 12)}y ago`;
}

export default function GuestbookList({
  entries,
  offline = false,
}: {
  entries: GuestbookEntry[];
  offline?: boolean;
}) {
  const motionOn = useMotionEnabled();

  return (
    <ul className="flex max-h-[380px] flex-col gap-2 overflow-y-auto pr-1">
      <AnimatePresence initial={false}>
        {entries.length === 0 ? (
          <motion.li
            key="empty"
            initial={motionOn ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={motionOn ? { opacity: 0 } : undefined}
            className="rounded-[8px] border border-border-hairline bg-canvas-base/65 p-4 text-center text-xs text-ink-muted"
          >
            {offline
              ? "Guestbook entries are unavailable while offline."
              : "No messages yet. Be the first to sign the wall."}
          </motion.li>
        ) : (
          entries.map((entry) => (
            <motion.li
              key={entry.id}
              layout={motionOn}
              initial={motionOn ? { opacity: 0, y: -8 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={motionOn ? { opacity: 0, y: -8 } : undefined}
              transition={
                motionOn
                  ? { type: "spring", damping: 26, stiffness: 220 }
                  : { duration: 0 }
              }
              className={`rounded-[8px] border border-border-hairline bg-canvas-base/75 p-3.5 transition-opacity duration-[var(--dur-fast)] ${
                entry.pending ? "opacity-60" : "opacity-100"
              }`}
            >
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <span className="truncate text-sm font-medium text-ink-primary">
                  {entry.name}
                </span>
                <span className="meta-label shrink-0 text-[10px] text-ink-muted">
                  {entry.pending
                    ? "Sending…"
                    : formatRelativeTime(entry.created_at)}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {entry.message}
              </p>
            </motion.li>
          ))
        )}
      </AnimatePresence>
    </ul>
  );
}
