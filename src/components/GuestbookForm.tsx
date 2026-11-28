"use client";

import { useEffect, useOptimistic, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  addGuestbookEntry,
  getGuestbookEntries,
} from "@/app/actions/guestbook";
import type { GuestbookEntry } from "@/lib/guestbook";
import GuestbookList from "./GuestbookList";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-[8px] bg-mineral-500 px-4 py-2.5 text-sm font-medium text-obsidian-950 transition-colors duration-[var(--dur-fast)] hover:bg-mineral-300 disabled:cursor-not-allowed disabled:opacity-60"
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

  const [optimisticEntries, addOptimisticEntry] = useOptimistic(
    entries,
    (state, entry: GuestbookEntry) => [entry, ...state],
  );

  useEffect(() => {
    let active = true;

    getGuestbookEntries()
      .then((data) => {
        if (active) setEntries(data);
      })
      .catch((error) => {
        console.error("Failed to load guestbook entries:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(formData: FormData) {
    const name = String(formData.get("name") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !message) return;

    const optimisticEntry: GuestbookEntry = {
      id: `optimistic-${Date.now()}`,
      name,
      message,
      created_at: new Date().toISOString(),
      pending: true,
    };

    addOptimisticEntry(optimisticEntry);

    try {
      const created = await addGuestbookEntry(formData);
      setEntries((previous) => [created, ...previous]);
      formRef.current?.reset();
    } catch (error) {
      console.error("Failed to add guestbook entry:", error);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <form ref={formRef} action={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="guestbook-name" className="meta-label">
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
            className="w-full rounded-[8px] border border-line bg-obsidian-950 p-3 text-sm text-alabaster-100 transition-colors duration-[var(--dur-fast)] placeholder:text-alabaster-500 focus:border-mineral-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="guestbook-message" className="meta-label">
            Message
          </label>
          <textarea
            id="guestbook-message"
            name="message"
            required
            maxLength={280}
            rows={3}
            placeholder="Your message"
            className="w-full resize-none rounded-[8px] border border-line bg-obsidian-950 p-3 text-sm text-alabaster-100 transition-colors duration-[var(--dur-fast)] placeholder:text-alabaster-500 focus:border-mineral-500 focus:outline-none"
          />
        </div>

        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      <GuestbookList entries={optimisticEntries} />
    </div>
  );
}
