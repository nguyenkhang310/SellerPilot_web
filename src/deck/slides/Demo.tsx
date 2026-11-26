import { useEffect, useRef, type CSSProperties } from "react";
import { extensionVideo } from "../../site/content";
import { Laptop, Phone } from "../../site/Devices";
import { useDeck } from "../DeckContext";
import { DeckVideo } from "../DeckVideo";
import { LIVE_INTRO_FPS, LIVE_INTRO_LEVELS } from "../liveIntroLevels";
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

/* ── Live Control intro: cinematic, Apple-keynote style ──────────────────────── */

// Live mode switches on at ~0.8 s in clips/live-intro.mp4: the glow and wave come alive then.
const LIVE_ON = 0.8;

/**
 * Follows the clip's pre-measured loudness while it plays and exposes it as CSS variables
 * (--lv, 0-1). Only opacity/transform read it, so this stays cheap on tablets and phones.
 */
function useSoundLevels(active: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !active) return;
    let raf = 0;
    let level = 0;
    let last = -1;
    const tick = () => {
      const video = root.querySelector("video");
      const target =
        video && !video.paused
          ? (LIVE_INTRO_LEVELS[Math.floor(video.currentTime * LIVE_INTRO_FPS)] ?? 0) / 100
          : 0;
      // Fast attack, slower release, like a VU meter.
      level += (target - level) * (target > level ? 0.45 : 0.12);
      if (Math.abs(level - last) > 0.004) {
        last = level;
        root.style.setProperty("--lv", level.toFixed(3));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return ref;
}

export function LiveIntroSlide() {
  const { index, total, active } = useDeck();
  const ref = useSoundLevels(active);
  return (
    <div ref={ref} className="dk-frame dk-li">
      {/* Pre-rendered glows (cheap to animate on phones and tablets). */}
      <img
        className="dk-li__aurora"
        src="/slides/live-aurora.webp"
        alt=""
        data-from={LIVE_ON}
        aria-hidden="true"
      />

      <div className="dk-li__copy">
        {/* One fixed colourway; a brighter copy of the same colours flares up with the voice. */}
        <h2 className="dk-li__title">
          <span className="dk-li__t dk-li__t--a">
            Live
            <br />
            Control
          </span>
          <span className="dk-li__t dk-li__t--flare" aria-hidden="true">
            Live
            <br />
            Control
          </span>
        </h2>
        <p className="dk-li__sub">Tính năng điều khiển SellerPilot bằng giọng nói</p>
        {/* Siri-like voice wave; its height follows the sound. */}
        <svg
          className="dk-li__wave"
          data-from={LIVE_ON}
          viewBox="0 0 720 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="dk-li-wave" x1="0" x2="1">
              <stop offset="0" stopColor="#ff8a1f" stopOpacity="0" />
              <stop offset="0.2" stopColor="#ff8a1f" />
              <stop offset="0.5" stopColor="#ff4f8b" />
              <stop offset="0.8" stopColor="#4aa8ff" />
              <stop offset="1" stopColor="#4aa8ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g>
            <path d="M0 60 C 60 10, 120 10, 180 60 S 300 110, 360 60 S 480 10, 540 60 S 660 110, 720 60" />
            <path d="M0 60 C 60 30, 120 30, 180 60 S 300 90, 360 60 S 480 30, 540 60 S 660 90, 720 60" />
            <path d="M0 60 C 60 45, 120 45, 180 60 S 300 75, 360 60 S 480 45, 540 60 S 660 75, 720 60" />
          </g>
        </svg>
      </div>

      <div className="dk-li__device" data-from={LIVE_ON} data-seek={0} title="Bấm để xem lại">
        <img className="dk-li__burst" src="/slides/live-burst.webp" alt="" aria-hidden="true" />
        <img className="dk-li__halo" src="/slides/live-halo.webp" alt="" aria-hidden="true" />
        <span className="dk-li__rim" aria-hidden="true" />
        <Phone>
          <DeckVideo
            src="/media/clips/live-intro.mp4"
            poster="/media/clips/live-intro-poster.jpg"
            label="Bật SellerPilot Live"
            sound
            cues
          />
        </Phone>
      </div>

      <span className="dk-li__page">
        {String(index + 1).padStart(2, "0")}
        <i> / {String(total).padStart(2, "0")}</i>
      </span>
    </div>
  );
}

/* ── Slide 7: Live Control: dark, voice demo with a live transcript ──────────── */

// Cue times (s) inside clips/app-live.mp4 (the clip keeps its audio).
// `seek` is where a click on the bubble jumps to, so the question is heard from its start.
const dialogue = [
  {
    from: 0.4,
    to: 4.1,
    seek: 0,
    who: "seller",
    text: "Bạn hãy cho tôi biết doanh thu của ngày hôm qua.",
  },
  { from: 4.1, to: 9.7, seek: 4.1, who: "ai", text: "Hiệu quả kinh doanh hôm qua: 45.252.000đ." },
  {
    from: 9.7,
    to: 13.7,
    seek: 9.3,
    who: "seller",
    text: "Vậy có những sản phẩm nào gần hết hàng?",
  },
  {
    from: 13.7,
    to: 999,
    seek: 13.7,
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
