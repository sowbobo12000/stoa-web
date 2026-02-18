"use client";

import { useEffect, useCallback } from "react";

export function useKeyboardShortcut(
  key: string,
  meta: boolean = false,
  callback: () => void
) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const isMeta = meta ? event.metaKey || event.ctrlKey : true;

      if (
        event.key.toLowerCase() === key.toLowerCase() &&
        isMeta
      ) {
        event.preventDefault();
        callback();
      }
    },
    [key, meta, callback]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}
