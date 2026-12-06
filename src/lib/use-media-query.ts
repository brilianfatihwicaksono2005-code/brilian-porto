"use client";

import { useSyncExternalStore } from "react";

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const FINE_POINTER_QUERY = "(pointer: fine) and (hover: hover)";
export const TABLET_UP_QUERY = "(min-width: 768px)";
export const DESKTOP_QUERY = "(min-width: 1024px)";
export const PINNED_DESKTOP_QUERY = "(min-width: 1024px) and (min-height: 700px)";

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

function subscribeTabletUp(onChange: () => void) {
  return subscribeToQuery(TABLET_UP_QUERY, onChange);
}

function subscribeDesktop(onChange: () => void) {
  return subscribeToQuery(DESKTOP_QUERY, onChange);
}

function subscribePinnedDesktop(onChange: () => void) {
  return subscribeToQuery(PINNED_DESKTOP_QUERY, onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getFinePointer() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getTabletUp() {
  return window.matchMedia(TABLET_UP_QUERY).matches;
}

function getDesktop() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getPinnedDesktop() {
  return window.matchMedia(PINNED_DESKTOP_QUERY).matches;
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

export function useIsTabletUp() {
  return useSyncExternalStore(
    subscribeTabletUp,
    getTabletUp,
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

export function useIsPinnedDesktop() {
  return useSyncExternalStore(
    subscribePinnedDesktop,
    getPinnedDesktop,
    getServerSnapshot,
  );
}
