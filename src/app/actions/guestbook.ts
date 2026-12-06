"use server";

import { revalidatePath } from "next/cache";
import { getSupabase, getSupabaseHost } from "@/lib/supabase";
import type { GuestbookEntry } from "@/lib/guestbook";

const MAX_NAME = 40;
const MAX_MESSAGE = 280;
const COLUMNS = "id, name, message, created_at";

export type GuestbookListResult =
  | { ok: true; entries: GuestbookEntry[] }
  | { ok: false; entries: GuestbookEntry[]; error: string; offline: boolean };

export type GuestbookMutationResult =
  | { ok: true; entry: GuestbookEntry }
  | { ok: false; error: string; offline: boolean };

function describeError(error: unknown, depth = 0): string {
  if (depth > 3) return "Nested error";

  if (error instanceof Error) {
    const parts = [error.message || error.name];
    const code = (error as { code?: unknown }).code;
    if (typeof code === "string" && code) {
      parts.push(`code: ${code}`);
    }
    const cause = (error as { cause?: unknown }).cause;
    if (cause !== undefined) {
      parts.push(`cause: ${describeError(cause, depth + 1)}`);
    }
    return parts.join(" | ");
  }

  if (typeof error === "object" && error !== null) {
    const record = error as Record<string, unknown>;
    const segments: string[] = [];

    for (const key of ["message", "error_description", "error", "details", "hint", "code", "statusText"]) {
      const value = record[key];
      if (typeof value === "string" && value.trim()) {
        segments.push(key === "message" ? value.trim() : `${key}: ${value.trim()}`);
      }
    }

    if (record.cause !== undefined) {
      segments.push(`cause: ${describeError(record.cause, depth + 1)}`);
    }

    if (segments.length > 0) {
      return segments.join(" | ");
    }

    try {
      return JSON.stringify(error);
    } catch {
      return "Unknown object error";
    }
  }

  return String(error);
}

function isUnreachableError(detail: string): boolean {
  const normalized = detail.toLowerCase();
  return (
    normalized.includes("enotfound") ||
    normalized.includes("fetch failed") ||
    normalized.includes("econnrefused") ||
    normalized.includes("etimedout") ||
    normalized.includes("eai_again") ||
    normalized.includes("missing supabase environment variables") ||
    normalized.includes("<!doctype") ||
    normalized.includes("<html") ||
    normalized.includes("cloudflare") ||
    normalized.includes("web server is down") ||
    /\b(502|503|504|520|521|522|523|524|525|526)\b/.test(normalized)
  );
}

function sanitizeDetail(detail: string): string {
  const withoutHtml = detail.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return withoutHtml.length > 160
    ? `${withoutHtml.slice(0, 157)}...`
    : withoutHtml;
}

export async function getGuestbookEntries(): Promise<GuestbookListResult> {
  try {
    const supabase = getSupabase();

    const { data, error } = await supabase
      .from("guestbook")
      .select(COLUMNS)
      .order("created_at", { ascending: false });

    if (error) {
      const detail = describeError(error);
      const offline = isUnreachableError(detail);
      console.error(
        `[guestbook] SELECT failed against ${getSupabaseHost()}: ${detail}`,
      );
      return {
        ok: false,
        entries: [],
        error: offline
          ? "Guestbook is temporarily offline while the database is waking up or unreachable."
          : `Failed to load guestbook: ${sanitizeDetail(detail)}`,
        offline,
      };
    }

    return { ok: true, entries: (data ?? []) as GuestbookEntry[] };
  } catch (error) {
    const detail = describeError(error);
    const offline = isUnreachableError(detail);
    console.error(
      `[guestbook] SELECT exception against ${getSupabaseHost()}: ${detail}`,
    );
    return {
      ok: false,
      entries: [],
      error: offline
        ? "Guestbook is temporarily offline while the database is waking up or unreachable."
        : `Failed to load guestbook: ${sanitizeDetail(detail)}`,
      offline,
    };
  }
}

export async function addGuestbookEntry(
  formData: FormData,
): Promise<GuestbookMutationResult> {
  const name = String(formData.get("name") ?? "")
    .trim()
    .slice(0, MAX_NAME);
  const message = String(formData.get("message") ?? "")
    .trim()
    .slice(0, MAX_MESSAGE);

  if (!name || !message) {
    return {
      ok: false,
      error: "Name and message are required.",
      offline: false,
    };
  }

  try {
    const supabase = getSupabase();

    const { data, error } = await supabase
      .from("guestbook")
      .insert({ name, message })
      .select(COLUMNS)
      .single();

    if (error) {
      const detail = describeError(error);
      const offline = isUnreachableError(detail);
      console.error(
        `[guestbook] INSERT failed against ${getSupabaseHost()}: ${detail}`,
      );
      return {
        ok: false,
        error: offline
          ? "Unable to submit right now — the guestbook database is waking up or temporarily offline."
          : `Failed to save entry: ${sanitizeDetail(detail)}`,
        offline,
      };
    }

    revalidatePath("/");

    return { ok: true, entry: data as GuestbookEntry };
  } catch (error) {
    const detail = describeError(error);
    const offline = isUnreachableError(detail);
    console.error(
      `[guestbook] INSERT exception against ${getSupabaseHost()}: ${detail}`,
    );
    return {
      ok: false,
      error: offline
        ? "Unable to submit right now — the guestbook database is waking up or temporarily offline."
        : `Failed to save entry: ${sanitizeDetail(detail)}`,
      offline,
    };
  }
}
