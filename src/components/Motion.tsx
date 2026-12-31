"use client";
// Starts the movement between two pages. Shows nothing itself.
// Used by the layout.
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { arrive } from "@/lib/motion/arrive";
import { leaveBack } from "@/lib/motion/leave";

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Tells lib/motion/ when a page has changed. Comes after the page in the layout, so the page is ready by then. */
export default function Motion() {
  const path = usePathname();
  useBeforePaint(arrive, [path]);
  useEffect(() => {
    // Before Next hears about it, so the old page is still there
    const back = () => leaveBack();
    addEventListener("popstate", back, { capture: true });
    return () => removeEventListener("popstate", back, { capture: true });
  }, []);
  return null;
}
