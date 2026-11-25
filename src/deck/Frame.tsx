import type { CSSProperties, ReactNode } from "react";
import { useDeck } from "./DeckContext";

export type Tone = "light" | "dark" | "orange" | "soft";

/** Stagger index for entrance animations (`.dk-in`). */
export const d = (n: number) => ({ "--d": n }) as CSSProperties;

const pad = (n: number) => String(n).padStart(2, "0");

export function Logos({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className={`dk-logos${onDark ? " dk-logos--pill" : ""}`}>
      <img
        src="/assets/hcmute-logo.png"
        alt="HCM-UTE - Trường Đại học Công nghệ Kỹ thuật TP. Hồ Chí Minh"
        width="1603"
        height="1941"
      />
      <span aria-hidden="true" />
      <img src="/assets/shipcode-logo.png" alt="ShipCODE" width="1254" height="1254" />
    </div>
  );
}

/** Shared slide chrome: logos + section label on top, credit + page number at the bottom. */
export function Frame({
  section,
  tone = "light",
  children,
  className = "",
}: {
  section?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  const { index, total } = useDeck();
  const dark = tone === "dark" || tone === "orange";
  return (
    <div className={`dk-frame dk-frame--${tone} ${className}`}>
      <header className="dk-top">
        <Logos onDark={dark} />
        {section && <span className="dk-section">{section}</span>}
      </header>
      <div className="dk-body">{children}</div>
      <footer className="dk-foot">
        <span>Nhóm ShipCODE</span>
        <span className="dk-page">
          {pad(index + 1)}
          <i> / {pad(total)}</i>
        </span>
      </footer>
    </div>
  );
}

export function Title({
  kicker,
  children,
  className = "",
}: {
  kicker?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`dk-heading ${className}`}>
      {kicker && (
        <p className="dk-kicker dk-in" style={d(0)}>
          {kicker}
        </p>
      )}
      <h2 className="dk-title dk-in" style={d(1)}>
        {children}
      </h2>
    </div>
  );
}
