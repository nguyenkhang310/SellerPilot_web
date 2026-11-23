import type { MutableRefObject } from "react";
import type { Chapter } from "../content";

export function ChapterList({
  chapters,
  active,
  onSelect,
  barsRef,
  variant = "list",
}: {
  chapters: Chapter[];
  active: number;
  onSelect: (index: number) => void;
  barsRef: MutableRefObject<(HTMLSpanElement | null)[]>;
  variant?: "list" | "tabs";
}) {
  return (
    <ol className={`sp-chapters sp-chapters--${variant}`}>
      {chapters.map((chapter, i) => (
        <li key={chapter.label}>
          <button
            type="button"
            className={`sp-chapter${i === active ? " is-active" : ""}`}
            aria-current={i === active ? "step" : undefined}
            onClick={() => onSelect(i)}
          >
            <span className="sp-chapter__num">0{i + 1}</span>
            <span className="sp-chapter__label">
              {chapter.label}
              {chapter.audio && <span className="sp-chapter__tag">Có tiếng</span>}
            </span>
            <span className="sp-chapter__desc">{chapter.desc}</span>
            <span className="sp-chapter__bar" aria-hidden="true">
              <span
                ref={(el) => {
                  barsRef.current[i] = el;
                }}
              />
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}
