"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePrefersReducedMotion } from "./use-media-query";

const STORAGE_KEY = "bfw-motion";

let cachedPreference: boolean | null = null;
const listeners = new Set<() => void>();

function readPreference() {
  if (cachedPreference !== null) return cachedPreference;

  try {
    cachedPreference = window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    cachedPreference = true;
  }

  return cachedPreference;
}

function writePreference(next: boolean) {
  cachedPreference = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    // storage unavailable — preference stays session-only
  }

  for (const listener of listeners) listener();
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    cachedPreference = event.newValue !== "off";
    onChange();
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerSnapshot() {
  return true;
}

type MotionContextValue = {
  enabled: boolean;
  motionOn: boolean;
  toggle: () => void;
};

const MotionContext = createContext<MotionContextValue | null>(null);

export function MotionProvider({ children }: { children: ReactNode }) {
  const systemReduced = usePrefersReducedMotion();
  const enabled = useSyncExternalStore(
    subscribe,
    readPreference,
    getServerSnapshot,
  );

  const motionOn = enabled && !systemReduced;

  useEffect(() => {
    document.documentElement.dataset.motion = motionOn ? "on" : "off";
  }, [motionOn]);

  const toggle = useCallback(() => {
    writePreference(!readPreference());
  }, []);

  const value = useMemo<MotionContextValue>(
    () => ({ enabled, motionOn, toggle }),
    [enabled, motionOn, toggle],
  );

  return (
    <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
  );
}

export function useMotion() {
  const context = useContext(MotionContext);

  if (!context) {
    throw new Error("useMotion must be used within a MotionProvider");
  }

  return context;
}

export function useMotionEnabled() {
  return useMotion().motionOn;
}