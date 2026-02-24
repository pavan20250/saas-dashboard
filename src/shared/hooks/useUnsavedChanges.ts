"use client";

import { useEffect, useCallback } from "react";

export function useUnsavedChanges(hasUnsavedChanges: boolean, message = "You have unsaved changes. Are you sure you want to leave?") {
  const handleBeforeUnload = useCallback(
    (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) e.preventDefault();
    },
    [hasUnsavedChanges]
  );

  useEffect(() => {
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [handleBeforeUnload]);

  return { hasUnsavedChanges };
}
