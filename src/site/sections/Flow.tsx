import { useEffect, useRef } from "react";
import { steps } from "../content";
import { Phone } from "../Devices";
import { useScrollProgress } from "../scroll";

/** Pinned horizontal track: vertical scroll moves the four steps sideways. */
export function Flow() {
  const ref = useScrollProgress<HTMLElement>("sticky");
  const trackRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const section = ref.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const measure = () => {
      const shift = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.setProperty("--shift", `${shift}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ref]);

  return (
    <section ref={ref} className="sp-flow" id="quy-trinh" aria-labelledby="flow-title">
      <div className="sp-flow__sticky">
        <ol ref={trackRef} className="sp-flow__track">
          <li className="sp-flow__intro">
            <p className="sp-kicker sp-kicker--ink">Quy trình</p>
            <h2 id="flow-title" className="sp-display sp-h2">
              Đăng bán qua chat
              <br />
              trong <em>4 bước.</em>
            </h2>
            <p className="sp-flow__hint">Cuộn để xem từng bước →</p>
          </li>
          {steps.map((step, i) => (
            <li key={step.title} className="sp-step">
              <div className="sp-step__text">
                <span className="sp-step__num">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              <Phone className="sp-step__phone">
                <img src={step.img} alt={`Bước ${i + 1}: ${step.title}`} loading="lazy" />
              </Phone>
            </li>
          ))}
        </ol>
        <div className="sp-flow__progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
