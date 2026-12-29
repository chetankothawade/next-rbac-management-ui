"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import {
  DEFAULT_LAYOUT_MODE,
  applyLayoutAttributes,
  readStoredLayoutMode,
  resolveLayoutMode,
} from "../lib/layoutAttributes";

const LAYOUT_MODE_EVENT = "nack-layout-mode-change";

function subscribe(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", callback);
  window.addEventListener(LAYOUT_MODE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LAYOUT_MODE_EVENT, callback);
  };
}

function getSnapshot() {
  return readStoredLayoutMode();
}

function getServerSnapshot() {
  return DEFAULT_LAYOUT_MODE;
}

/**
 * Subscribe to persisted light/dark mode via `useSyncExternalStore` so theme
 * toggles stay synchronized across `sessionStorage` and component trees.
 */
export default function useLayoutTheme() {
  const layoutMode = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    applyLayoutAttributes({
      "data-layout-mode": resolveLayoutMode(layoutMode),
    });
  }, [layoutMode]);

  const setLayoutMode = useCallback((mode) => {
    const nextMode = resolveLayoutMode(mode);

    if (typeof window !== "undefined") {
      sessionStorage.setItem("data-layout-mode", nextMode);
      window.dispatchEvent(new Event(LAYOUT_MODE_EVENT));
    }
  }, []);

  return { layoutMode, setLayoutMode };
}
