"use client";

import { useEffect, useState } from "react";
import { DEFAULT_THEME } from "@/lib/default-theme";
import { readThemeFromStorage, writeThemeToStorage } from "@/lib/theme-storage";
import type { EditorTab, PreviewMode, ThemeConfig } from "@/types/theme";

/** Shared theme state, hydrated from browser storage before any writes are allowed. */
export function useThemeEditor() {
  const [theme, setTheme] = useState<ThemeConfig>(() => DEFAULT_THEME);
  const [activeTab, setActiveTab] = useState<EditorTab>("General");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore external browser storage before allowing persistence.
      setTheme(readThemeFromStorage(window.localStorage));
    } catch {
      // Storage can be blocked by browser settings or privacy modes; keep defaults in memory.
      setStorageAvailable(false);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated || !storageAvailable) return;

    try {
      writeThemeToStorage(window.localStorage, theme);
    } catch {
      // Persistence is best-effort; editor state remains fully usable in memory.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Surface storage failure from the external write operation.
      setStorageAvailable(false);
    }
  }, [theme, isHydrated, storageAvailable]);

  function updateThemeSection<K extends keyof ThemeConfig>(
    section: K,
    patch: Partial<ThemeConfig[K]>,
  ) {
    setTheme((current) => ({
      ...current,
      [section]: { ...current[section], ...patch },
    }));
  }

  return { theme, activeTab, setActiveTab, previewMode, setPreviewMode, updateThemeSection, isHydrated, storageAvailable };
}
