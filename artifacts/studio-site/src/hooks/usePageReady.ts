"use client";

import { useState, useEffect } from "react";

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
