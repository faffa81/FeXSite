import { useEffect } from "react";

/**
 * Adds `.is-visible` to every `[data-reveal]` element once it scrolls into
 * view. Elements start hidden in CSS; reduced-motion users get them straight
 * away, and so does anyone without IntersectionObserver.
 */
export function useReveal(deps: readonly unknown[] = []): void {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // A background tab never receives intersection callbacks, so show the
    // content instead of leaving it hidden until the tab is opened.
    if (
      reducedMotion ||
      typeof IntersectionObserver === "undefined" ||
      document.visibilityState === "hidden"
    ) {
      // Skip the fade as well: a hidden document never advances a transition.
      document.documentElement.classList.add("no-reveal-transition");
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, deps);
}
