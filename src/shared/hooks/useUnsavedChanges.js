import { useCallback, useEffect, useRef } from "react";
import { useBlocker } from "react-router-dom";

export function useUnsavedChanges(isDirty) {
  const isDirtyRef = useRef(isDirty);
  isDirtyRef.current = isDirty;

  const skipRef = useRef(false);

  const blocker = useBlocker(
    useCallback(() => isDirtyRef.current && !skipRef.current, []),
  );

  // Call this right before programmatic navigate() after a successful save
  const allowNavigation = useCallback(() => {
    skipRef.current = true;
  }, []);

  useEffect(() => {
    if (!isDirty) return;
    const handler = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);

  return { blocker, allowNavigation };
}
