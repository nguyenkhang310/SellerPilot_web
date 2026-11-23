import type { CSSProperties } from "react";
import { statement } from "../content";
import { useScrollProgress } from "../scroll";

export function Statement() {
  const ref = useScrollProgress<HTMLElement>("sticky");
  const lead = statement.lead.split(" ");
  const highlight = statement.highlight.split(" ");
  const total = lead.length + highlight.length;

  return (
    <section
      ref={ref}
      className="sp-statement"
      aria-label="Vấn đề của người bán"
      style={{ "--n": total } as CSSProperties}
    >
      <div className="sp-statement__sticky">
        <p className="sp-statement__text sp-wrap">
          {lead.map((word, i) => (
            <span key={`l${i}`} className="sp-word" style={{ "--i": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
          <br />
          {highlight.map((word, i) => (
            <span
              key={`h${i}`}
              className="sp-word sp-word--hl"
              style={{ "--i": lead.length + i } as CSSProperties}
            >
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
