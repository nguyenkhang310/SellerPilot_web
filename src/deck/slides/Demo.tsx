import type { CSSProperties } from "react";
import { extensionVideo } from "../../site/content";
import { Laptop, Phone } from "../../site/Devices";
import { DeckVideo } from "../DeckVideo";
import { d, Frame, Title } from "../Frame";

const clips = {
  quanly: "/media/clips/app-quanly.mp4",
  hoiai: "/media/clips/app-hoiai.mp4",
  dangban: "/media/clips/app-dangban.mp4",
  live: "/media/clips/app-live.mp4",
  extension: "/media/clips/extension.mp4",
};

const posters = {
  quanly: "/assets/sellerpilot-dashboard.png",
  hoiai: "/assets/sellerpilot-assistant.png",
  dangban: "/media/steps/step-2.jpg",
  live: "/media/clips/app-live-poster.jpg",
  extension: extensionVideo.poster,
};

/* ── Slide 5: Solution: white slide, orange band, three phones playing demos ── */

const fan = [
  { key: "quanly", label: "Quản lý" },
  { key: "hoiai", label: "Trợ lý AI" },
  { key: "dangban", label: "Đăng bán" },
] as const;

export function SolutionSlide() {
  return (
    <Frame section="Giải pháp">
      <div className="dk-sol">
        <div className="dk-sol__band" aria-hidden="true" />
        <div className="dk-sol__copy">
          <h2 className="dk-sol__title dk-in" style={d(1)}>
            SellerPilot gom
            <br />
            tất cả vào
            <br />
            <em>một cuộc trò chuyện</em>
          </h2>
          <p className="dk-sol__ratio dk-in" style={d(2)}>
            <strong>5-6</strong> trang quản lý, thay bằng <strong>1</strong> khung chat
          </p>
        </div>

        <div className="dk-sol__stage">
          {fan.map((item, i) => (
            <figure
              key={item.key}
              className={`dk-sol__phone dk-sol__phone--${i} dk-in`}
              style={d(2 + i)}
            >
              <Phone>
                <DeckVideo
                  src={clips[item.key]}
                  poster={posters[item.key]}
                  label={`Demo ${item.label}`}
                  loop
                />
              </Phone>
              <figcaption>
                <span>0{i + 1}</span>
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ── Steps that follow the video; click one to jump the video there ─────────── */

interface Cue {
  from: number;
  to: number;
  title: string;
}

function CueSteps({ steps, className = "" }: { steps: Cue[]; className?: string }) {
  return (
    <ol className={`dk-cues ${className}`}>
      {steps.map((step, i) => (
        <li key={step.title} className="dk-in" style={d(2 + i * 0.6)}>
          <button
            type="button"
            className="dk-cue"
            data-from={step.from}
            data-to={step.to}
            data-seek={step.from}
            title="Bấm để xem đoạn này"
          >
            <span className="dk-cue__num">0{i + 1}</span>
            <strong>{step.title}</strong>
            <span className="dk-cue__bar" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ol>
  );
}

/* ── Slide 6: App demo: big 3D phone + steps that follow the video ──────────── */

// Cue times (s) inside clips/app-dangban.mp4.
const appSteps: Cue[] = [
  { from: 0, to: 10.9, title: "Gửi ảnh và một câu lệnh" },
  { from: 10.9, to: 14.6, title: "Kiểm tra bản nháp" },
  { from: 14.6, to: 17.6, title: "Bấm đăng lên sàn" },
  { from: 17.6, to: 20.4, title: "Có ngay trong danh sách" },
];

export function AppDemoSlide() {
  return (
    <Frame section="Giải pháp">
      <div className="dk-demo">
        <div className="dk-demo__copy">
          <Title className="dk-heading--demo">
            Thao tác bán hàng
            <br />
            <em>qua cuộc trò chuyện</em>
          </Title>
          <CueSteps steps={appSteps} />
        </div>
        <div className="dk-demo__stage">
          <div className="dk-demo__disc dk-pop" style={d(1)} />
          <div className="dk-demo__phone dk-in" style={d(2)}>
            <Phone>
              <DeckVideo
                src={clips.dangban}
                poster={posters.dangban}
                label="Demo đăng bán từ ảnh"
                cues
              />
            </Phone>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ── Slide 7: Live Control: dark, voice demo with a live transcript ──────────── */

// Cue times (s) inside clips/app-live.mp4 (the clip keeps its audio).
// `seek` is where a click on the bubble jumps to, so the question is heard from its start.
const dialogue = [
  {
    from: 4,
    to: 8,
    seek: 0,
    who: "seller",
    text: "Bạn hãy cho tôi biết doanh thu của ngày hôm qua.",
  },
  { from: 8, to: 13.7, seek: 8, who: "ai", text: "Hiệu quả kinh doanh hôm qua: 45.252.000đ." },
  {
    from: 13.7,
    to: 17.7,
    seek: 11,
    who: "seller",
    text: "Vậy có những sản phẩm nào gần hết hàng?",
  },
  {
    from: 17.7,
    to: 999,
    seek: 17.7,
    who: "ai",
    text: "Hiện có 12 mã sản phẩm còn từ 5 sản phẩm trở xuống.",
  },
] as const;

const BARS = 30;

export function LiveDemoSlide() {
  return (
    <Frame section="Giải pháp" tone="dark">
      <div className="dk-demo dk-demo--live">
        <div className="dk-demo__copy">
          <Title>
            Live Control <em>cho bản Ultimate</em>
          </Title>
          <div className="dk-wave dk-in" style={d(2)} aria-hidden="true">
            {Array.from({ length: BARS }, (_, i) => (
              <span
                key={i}
                style={
                  {
                    "--wd": `${(i * 137) % 900}ms`,
                    "--wh": `${30 + ((i * 53) % 70)}%`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <ol className="dk-dialogue">
            {dialogue.map((line) => (
              <li
                key={line.text}
                className={`dk-dialogue__line dk-dialogue__line--${line.who}`}
                data-from={line.from}
                data-to={line.to}
              >
                {line.who === "ai" && (
                  <img className="dk-dialogue__avatar" src="/assets/sellerpilot-logo.png" alt="" />
                )}
                <button
                  type="button"
                  className="dk-dialogue__bubble"
                  data-seek={line.seek}
                  title="Bấm để nghe lại đoạn này"
                >
                  {line.text}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="dk-demo__stage">
          <div className="dk-demo__ring dk-pop" style={d(1)} />
          <div className="dk-demo__phone dk-in" style={d(2)}>
            <Phone>
              <DeckVideo
                src={clips.live}
                poster={posters.live}
                label="Demo Live Control bằng giọng nói"
                sound
                cues
              />
            </Phone>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ── Slide 8: Extension: tilted laptop, chapters follow the video ──────────── */

export function ExtensionSlide() {
  const chapters = extensionVideo.chapters;
  const steps: Cue[] = chapters.map((chapter, i) => ({
    from: chapter.start,
    to: chapters[i + 1]?.start ?? extensionVideo.duration,
    title: chapter.label,
  }));
  return (
    <Frame section="Giải pháp" tone="soft">
      <div className="dk-ext">
        <div className="dk-ext__copy">
          <Title>
            SellerPilot <em>trên Chrome</em>
          </Title>
          <CueSteps steps={steps} className="dk-cues--ext" />
        </div>
        <div className="dk-ext__device dk-in" style={d(2)}>
          <Laptop>
            <DeckVideo
              src={clips.extension}
              poster={posters.extension}
              label="Demo SellerPilot Extension trên Shopee"
              cues
            />
          </Laptop>
        </div>
      </div>
    </Frame>
  );
}
