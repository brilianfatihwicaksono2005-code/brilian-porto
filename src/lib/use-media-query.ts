"use client";

import { useSyncExternalStore } from "react";

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const FINE_POINTER_QUERY = "(pointer: fine) and (hover: hover)";
export const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeToQuery(query: string, onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function subscribeReducedMotion(onChange: () => void) {
  return subscribeToQuery(REDUCED_MOTION_QUERY, onChange);
}

function subscribeFinePointer(onChange: () => void) {
  return subscribeToQuery(FINE_POINTER_QUERY, onChange);
}

function subscribeDesktop(onChange: () => void) {
  return subscribeToQuery(DESKTOP_QUERY, onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getFinePointer() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getDesktop() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerSnapshot,
  );
}

export function useFinePointer() {
  return useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    getServerSnapshot,
  );
}

export function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    getDesktop,
    getServerSnapshot,
  );
}
