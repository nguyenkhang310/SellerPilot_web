import type { CSSProperties } from "react";
import { SellerPilotLogo } from "../Devices";
import { Reveal } from "../Reveal";
import { requestChapter } from "../useChapterVideo";

// Lines spoken in the Live Control part of the app recording.
const dialogue = [
  { who: "seller", text: "Bạn hãy cho tôi biết doanh thu của ngày hôm qua." },
  { who: "ai", text: "Hiệu quả kinh doanh hôm qua: 45.252.000đ." },
  { who: "seller", text: "Vậy có những sản phẩm nào gần hết hàng?" },
  { who: "ai", text: "Hiện có 12 mã sản phẩm còn từ 5 sản phẩm trở xuống." },
] as const;

const BARS = 36;

export function LiveControl() {
  const listen = () => {
    document.getElementById("app")?.scrollIntoView({ behavior: "smooth", block: "center" });
    requestChapter({ video: "app", chapter: 3, unmute: true });
  };

  return (
    <section className="sp-live" id="live-control" aria-labelledby="live-title">
      <div className="sp-wrap sp-live__grid">
        <Reveal className="sp-live__copy">
          <p className="sp-kicker sp-kicker--light">Có trong gói Ultimate</p>
          <h2 id="live-title" className="sp-display sp-h2">
            Live <em>Control.</em>
          </h2>
          <p className="sp-lead">
            Không cần gõ. Ra lệnh bằng giọng nói, SellerPilot nghe, hiểu và trả lời ngay theo thời
            gian thực.
          </p>
          <button type="button" className="sp-btn sp-btn--primary" onClick={listen}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 6h2.5L8 3v10L4.5 10H2z" />
              <path
                d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.3 3.6a6 6 0 0 1 0 8.8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
            Nghe thử Live Control
          </button>
        </Reveal>

        <div className="sp-live__voice">
          <div className="sp-wave" aria-hidden="true">
            {Array.from({ length: BARS }, (_, i) => (
              <span
                key={i}
                style={
                  {
                    "--d": `${(i * 137) % 900}ms`,
                    "--h": `${30 + ((i * 53) % 70)}%`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <ol className="sp-live__dialogue">
            {dialogue.map((line, i) => (
              <li key={line.text} className={`sp-live__line sp-live__line--${line.who}`}>
                <Reveal delay={i * 260}>
                  {line.who === "ai" && <SellerPilotLogo className="sp-live__avatar" />}
                  <p>{line.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
