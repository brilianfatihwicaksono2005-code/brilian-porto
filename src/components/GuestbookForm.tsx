"use client";

import { useEffect, useOptimistic, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, WifiOff } from "lucide-react";
import {
  addGuestbookEntry,
  getGuestbookEntries,
} from "@/app/actions/guestbook";
import type { GuestbookEntry } from "@/lib/guestbook";
import GuestbookList from "./GuestbookList";

type StatusNotice = {
  type: "offline" | "error";
  text: string;
} | null;

function SubmitButton({ disabled }: { disabled?: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="inline-flex items-center gap-2 rounded-[8px] bg-ink-primary px-4 py-2.5 text-sm font-semibold text-ink-inverse transition-[transform,background-color] duration-[var(--dur-fast)] hover:-translate-y-0.5 hover:bg-vermilion disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <>
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
          Sending
        </>
      ) : (
        "Sign the wall"
      )}
    </button>
  );
}

export default function GuestbookForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [notice, setNotice] = useState<StatusNotice>(null);

  const [optimisticEntries, addOptimisticEntry] = useOptimistic(
    entries,
    (state, entry: GuestbookEntry) => [entry, ...state],
  );

  useEffect(() => {
    let active = true;

    getGuestbookEntries().then((result) => {
      if (!active) return;

      if (result.ok) {
        setEntries(result.entries);
        setNotice(null);
      } else {
        setEntries(result.entries);
        setNotice({
          type: result.offline ? "offline" : "error",
          text: result.error,
        });
      }
    });

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(formData: FormData) {
    const name = String(formData.get("name") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !message) {
      setNotice({ type: "error", text: "Name and message are required." });
      return;
    }

    setNotice(null);

    const optimisticEntry: GuestbookEntry = {
      id: `optimistic-${Date.now()}`,
      name,
      message,
      created_at: new Date().toISOString(),
      pending: true,
    };

    addOptimisticEntry(optimisticEntry);

    const result = await addGuestbookEntry(formData);

    if (result.ok) {
      setEntries((previous) => [result.entry, ...previous]);
      formRef.current?.reset();
      return;
    }

    setNotice({
      type: result.offline ? "offline" : "error",
      text: result.error,
    });
  }

  return (
    <div className="flex flex-col gap-6">
      {notice ? (
        <div
          role={notice.type === "offline" ? "status" : "alert"}
          className="flex items-start gap-2.5 rounded-[8px] border border-border-hairline bg-surface-stone/65 px-3.5 py-2.5 text-xs leading-relaxed text-ink-primary"
        >
          {notice.type === "offline" ? (
            <WifiOff
              aria-hidden="true"
              size={14}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0 text-ochre"
            />
          ) : (
            <AlertCircle
              aria-hidden="true"
              size={14}
              strokeWidth={1.75}
              className="mt-0.5 shrink-0 text-vermilion"
            />
          )}
          <span>{notice.text}</span>
        </div>
      ) : null}

      <form ref={formRef} action={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="guestbook-name"
            className="meta-label text-ink-secondary"
          >
            Name
          </label>
          <input
            id="guestbook-name"
            name="name"
            type="text"
            required
            maxLength={40}
            autoComplete="off"
            placeholder="Your name"
            className="w-full rounded-[8px] border border-border-hairline bg-canvas-base/75 p-3 text-sm text-ink-primary transition-colors duration-[var(--dur-fast)] placeholder:text-ink-muted focus:border-cobalt"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="guestbook-message"
            className="meta-label text-ink-secondary"
          >
            Message
          </label>
          <textarea
            id="guestbook-message"
            name="message"
            required
            maxLength={280}
            rows={3}
            placeholder="Your message"
            className="w-full resize-none rounded-[8px] border border-border-hairline bg-canvas-base/75 p-3 text-sm text-ink-primary transition-colors duration-[var(--dur-fast)] placeholder:text-ink-muted focus:border-cobalt"
          />
        </div>

        <div className="flex justify-end">
          <SubmitButton disabled={notice?.type === "offline"} />
        </div>
      </form>

      <GuestbookList
        entries={optimisticEntries}
        offline={notice?.type === "offline"}
      />
    </div>
  );
}
