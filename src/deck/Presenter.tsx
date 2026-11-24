import { useEffect, useState } from "react";
import "../site/site.css";
import "./deck.css";
import { slides } from "./slides";
import { SlideView } from "./SlideView";
import { useDeckNav } from "./useDeckNav";

const fmt = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const totalSeconds = slides.reduce((sum, s) => sum + s.seconds, 0);

/** Speaker view: current + next slide, notes, timer. Stays in sync with the audience window. */
export function Presenter() {
  const total = slides.length;
  const { index, go, next, prev } = useDeckNav(total, "#presenter");
  const [start, setStart] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key;
      if (/^\d$/.test(key)) {
        setTyped((t) => (t + key).slice(-2));
        return;
      }
      if (key === "Enter" && typed) {
        go(parseInt(typed, 10) - 1);
        setTyped("");
        return;
      }
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(key)) {
        event.preventDefault();
        next();
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(key)) {
        event.preventDefault();
        prev();
      } else if (key === "Escape") setTyped("");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, next, prev, typed]);

  const elapsed = (now - start) / 1000;
  const planned = slides.slice(0, index).reduce((sum, s) => sum + s.seconds, 0);
  const drift = elapsed - planned;
  const slide = slides[index];
  const upcoming = slides[index + 1];

  return (
    <div className="dk-presenter">
      <header className="dk-presenter__bar">
        <strong>
          Seller<em>Pilot</em>, màn hình người thuyết trình
        </strong>
        <div className="dk-presenter__clock">
          <span>
            Đã nói <b>{fmt(elapsed)}</b>
          </span>
          <span className={drift > 20 ? "is-late" : drift < -20 ? "is-early" : ""}>
            {drift > 20 ? "Chậm" : drift < -20 ? "Nhanh" : "Đúng nhịp"} {fmt(Math.abs(drift))}
          </span>
          <span>
            Dự kiến <b>{fmt(totalSeconds)}</b>
          </span>
          <button type="button" onClick={() => setStart(Date.now())}>
            Đặt lại giờ
          </button>
        </div>
      </header>

      <main className="dk-presenter__main">
        <div className="dk-presenter__current">
          <SlideView slide={slide} index={index} total={total} live />
          <div className="dk-presenter__nav">
            <button type="button" onClick={prev} disabled={index === 0}>
              ← Trước
            </button>
            <span>
              Slide <b>{index + 1}</b> / {total}: {slide.title}, khoảng {slide.seconds} giây
              {typed && <em>. Đi tới slide {typed}, nhấn Enter</em>}
            </span>
            <button type="button" onClick={next} disabled={index === total - 1}>
              Sau →
            </button>
          </div>
        </div>

        <aside className="dk-presenter__side">
          <div className="dk-presenter__next">
            <p>Tiếp theo{upcoming ? `: ${upcoming.title}` : ""}</p>
            {upcoming ? (
              <SlideView slide={upcoming} index={index + 1} total={total} />
            ) : (
              <div className="dk-presenter__end">Hết bài. Mời Hội đồng đặt câu hỏi</div>
            )}
          </div>
          <div className="dk-presenter__notes">
            <p>Ghi chú</p>
            <ul>
              {slide.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}
