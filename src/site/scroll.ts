import { useEffect, useRef } from "react";

/**
 * Scroll-driven animation helpers.
 *
 * A single rAF-throttled scroll listener writes a `--p` custom property (0–1) on every
 * registered element; all motion is then expressed in CSS with calc().
 *  - "sticky": progress through a tall section whose child is `position: sticky`.
 *  - "view":   progress of an element crossing the viewport (0 = entering at the bottom).
 */
type Mode = "sticky" | "view";

interface Entry {
  el: HTMLElement;
  mode: Mode;
}

const entries = new Set<Entry>();
let frame = 0;

function measure() {
  frame = 0;
  const vh = window.innerHeight;
  for (const { el, mode } of entries) {
    const rect = el.getBoundingClientRect();
    let p: number;
    if (mode === "sticky") {
      const travel = rect.height - vh;
      p = travel > 0 ? -rect.top / travel : rect.top <= 0 ? 1 : 0;
    } else {
      p = (vh - rect.top) / (vh + rect.height);
    }
    el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(measure);
}

export function useScrollProgress<T extends HTMLElement>(mode: Mode = "sticky") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const entry = { el, mode };
    entries.add(entry);
    if (entries.size === 1) {
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }
    schedule();
    return () => {
      entries.delete(entry);
      if (!entries.size) {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      }
    };
  }, [mode]);

  return ref;
}

/** Adds `is-visible` once the element scrolls into view (for one-shot reveals). */
export function useReveal<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
