import { useState, useEffect } from "react";

/**
 * Returns true once:
 * 1. document.fonts.ready has resolved (all web fonts loaded/swapped), AND
 * 2. at least `minDelay` ms have passed (so the skeleton feels intentional)
 */
export function usePageReady(minDelay = 500) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    const start = Date.now();

    document.fonts.ready.then(() => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, minDelay - elapsed);
      setTimeout(() => {
        if (mounted) setReady(true);
      }, remaining);
    });

    return () => {
      mounted = false;
    };
  }, []);

  return ready;
}
