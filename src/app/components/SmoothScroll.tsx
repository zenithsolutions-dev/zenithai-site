"use client";

import type Lenis from "lenis";
import { useEffect } from "react";

/**
 * Lenis smooth scroll is treated as a progressive enhancement, not a baseline.
 * We render plain native scroll first (so mobile gets a fast first paint with a
 * free main thread), then start Lenis only when ALL of these hold:
 *   - the viewport is desktop-width (>= 1024px),
 *   - the user has not requested reduced motion,
 *   - the connection is not in Save-Data mode.
 * The library is downloaded in an idle callback, so phones never fetch it.
 *
 * It must not wrap the page: swapping a wrapper in after hydration made React
 * throw away and rebuild the whole page on desktop. Lenis drives the native
 * window scroll, so GSAP ScrollTrigger follows it through normal scroll events.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const saveData = connection?.saveData === true;

    if (prefersReducedMotion || !isDesktop || saveData) return; // native scroll

    let lenis: Lenis | undefined;
    let cancelled = false;
    const enable = () => {
      import("lenis").then(
        ({ default: Lenis }) => {
          if (cancelled) return;
          lenis = new Lenis({
            lerp: 0.08,
            duration: 1.2,
            smoothWheel: true,
            autoRaf: true,
            // Otherwise a link clicked mid-glide opens the next page part-way down.
            stopInertiaOnNavigate: true,
          });
        },
        () => {} // chunk failed to load: native scroll keeps working
      );
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const id = w.requestIdleCallback
      ? w.requestIdleCallback(enable)
      : window.setTimeout(enable, 1);

    return () => {
      cancelled = true;
      if (w.cancelIdleCallback) w.cancelIdleCallback(id);
      else window.clearTimeout(id);
      lenis?.destroy();
    };
  }, []);

  return null;
}
