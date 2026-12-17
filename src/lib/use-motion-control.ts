"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
const readPreference = () => window.matchMedia(query).matches;
// Pause before hydration so reduced-motion users never receive automatic playback.
const serverPreference = () => true;

export function useMotionControl() {
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const subscribe = useCallback((notify: () => void) => {
    const media = window.matchMedia(query);
    const change = () => { setUserPaused(null); notify(); };
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  const reducedMotion = useSyncExternalStore(subscribe, readPreference, serverPreference);
  const paused = userPaused ?? reducedMotion;
  return {
    paused,
    reducedMotion,
    toggle: () => setUserPaused((current) => !(current ?? reducedMotion)),
  };
}
