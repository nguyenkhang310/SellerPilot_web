import { useEffect, useRef, useState } from "react";
import { DeckContext } from "./DeckContext";
import type { SlideDef } from "./slides";

/** Renders one slide scaled to the width of its container (thumbnails, presenter view). */
export function SlideView({
  slide,
  index,
  total,
  live = false,
}: {
  slide: SlideDef;
  index: number;
  total: number;
  /** Animate and play video (current slide in presenter view). */
  live?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.2);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 1920));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { Component } = slide;
  return (
    <div ref={ref} className="dk-view">
      <div className="dk-view__canvas" style={{ transform: `scale(${scale})` }}>
        <DeckContext.Provider value={{ index, total, active: live, near: live, still: !live }}>
          <section
            key={live ? `live-${index}` : `still-${index}`}
            className={`dk-slide is-active${live ? "" : " dk-slide--still"}`}
          >
            <Component />
          </section>
        </DeckContext.Provider>
      </div>
    </div>
  );
}
