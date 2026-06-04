"use client";

import { usePageReady } from "@/hooks/usePageReady";
import { PageSkeleton } from "@/components/PageSkeleton";

export function PageLoader() {
  const ready = usePageReady(550);
  return <PageSkeleton visible={!ready} />;
}
