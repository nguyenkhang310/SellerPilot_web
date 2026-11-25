import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import "../site/site.css";
import "./deck.css";
import { DeckContext } from "./DeckContext";
import { slides } from "./slides";
import { SlideView } from "./SlideView";
import { useDeckNav } from "./useDeckNav";

const params = () => new URLSearchParams(window.location.search);
const exportMode = () => params().has("export");
/** PowerPoint capture: like export, but devices face front so videos can be laid over their screens. */
const pptxMode = () => params().has("pptx");

function useStageScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const update = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return scale;
}

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else document.documentElement.requestFullscreen().catch(() => {});
}

function openPresenter(index: number) {
  window.open(`#presenter/${index + 1}`, "sellerpilot-presenter", "width=1360,height=860");
}

export function Deck() {
  const total = slides.length;
  const still = exportMode();
  const pptx = pptxMode();

  // Expose titles and speaker notes to the PowerPoint export script.
  useEffect(() => {
    if (still) {
      (window as unknown as { __deck: unknown }).__deck = slides.map(({ title, notes }) => ({
        title,
        notes,
      }));
    }
  }, [still]);
  const { index, go, next, prev } = useDeckNav(total, "#slides");
  const scale = useStageScale();
  const [overview, setOverview] = useState(false);
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef(0);

  const wake = useCallback(() => {
    setIdle(false);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIdle(true), 2500);
  }, []);

  useEffect(() => {
    wake();
    window.addEventListener("mousemove", wake);
    return () => window.removeEventListener("mousemove", wake);
  }, [wake]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key;
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(key)) {
        event.preventDefault();
        next();
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(key)) {
        event.preventDefault();
        prev();
      } else if (key === "Home") go(0);
      else if (key === "End") go(total - 1);
      else if (key === "f" || key === "F") toggleFullscreen();
      else if (key === "g" || key === "G") setOverview((v) => !v);
      else if (key === "p" || key === "P") openPresenter(index);
      else if (key === "Escape") setOverview(false);
      else if (key === "m" || key === "M") {
        document.querySelectorAll<HTMLVideoElement>(".dk-slide.is-active video").forEach((v) => {
          v.muted = !v.muted;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, next, prev, index, total]);

  return (
    <div
      className={`dk-deck${still ? " dk-deck--export" : ""}${pptx ? " dk-deck--pptx" : ""}${idle ? " is-idle" : ""}`}
      style={{ "--scale": scale } as CSSProperties}
    >
      <div className="dk-stage" onClick={still ? undefined : next}>
        {slides.map(({ id, Component }, i) => {
          if (still && i !== index) return null;
          const state = i === index ? "is-active" : i < index ? "is-past" : "is-future";
          return (
            <DeckContext.Provider
              key={id}
              value={{
                index: i,
                total,
                active: i === index && !still,
                near: Math.abs(i - index) <= 1,
                still,
              }}
            >
              <section
                className={`dk-slide ${state}${still ? " dk-slide--still" : ""}`}
                aria-hidden={i !== index}
                aria-label={`Slide ${i + 1}: ${slides[i].title}`}
              >
                <Component />
              </section>
            </DeckContext.Provider>
          );
        })}
      </div>

      {!still && (
        <>
          <div className="dk-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${(index + 1) / total})` }} />
          </div>

          <nav className="dk-ui" aria-label="Điều khiển trình chiếu">
            <button type="button" onClick={prev} aria-label="Slide trước" disabled={index === 0}>
              ←
            </button>
            <span className="dk-ui__count">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Slide sau"
              disabled={index === total - 1}
            >
              →
            </button>
            <span className="dk-ui__sep" />
            <button type="button" onClick={() => setOverview((v) => !v)} title="Phím G">
              Tất cả slide
            </button>
            <button type="button" onClick={() => openPresenter(index)} title="Phím P">
              Ghi chú người nói
            </button>
            <button type="button" onClick={toggleFullscreen} title="Phím F">
              Toàn màn hình
            </button>
            <a href="/downloads/SellerPilot-Slide-Thuyet-Trinh.pptx" download>
              Tải PowerPoint
            </a>
            <a href="/downloads/SellerPilot-Slide-Thuyet-Trinh.pdf" download>
              PDF
            </a>
            <a href="#top">Trang web</a>
          </nav>

          {overview && (
            <div className="dk-overview" role="dialog" aria-label="Tất cả slide">
              <div className="dk-overview__head">
                <strong>Tất cả slide</strong>
                <button type="button" onClick={() => setOverview(false)}>
                  Đóng (Esc)
                </button>
              </div>
              <ol className="dk-overview__grid">
                {slides.map((slide, i) => (
                  <li key={slide.id}>
                    <button
                      type="button"
                      className={i === index ? "is-current" : undefined}
                      onClick={() => {
                        go(i);
                        setOverview(false);
                      }}
                    >
                      <SlideView slide={slide} index={i} total={total} />
                      <span>
                        {i + 1}. {slide.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </>
      )}
    </div>
  );
}
