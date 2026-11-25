import { useEffect, useRef } from "react";
import { useDeck } from "./DeckContext";

/**
 * Toggle `is-seen` / `is-on` / `is-done` on every `[data-from]` element of the slide so
 * captions, steps and chat bubbles follow the demo video's timeline.
 */
function syncCues(video: HTMLVideoElement) {
  const slide = video.closest(".dk-slide");
  if (!slide) return;
  const t = video.currentTime;
  slide.querySelectorAll<HTMLElement>("[data-from]").forEach((el) => {
    const from = Number(el.dataset.from);
    const to = el.dataset.to ? Number(el.dataset.to) : Infinity;
    el.classList.toggle("is-seen", t >= from);
    el.classList.toggle("is-on", t >= from && t < to);
    el.classList.toggle("is-done", t >= to);
    // Progress through this cue (0-1), drawn as a thin bar under steps.
    if (Number.isFinite(to)) {
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, (t - from) / (to - from)))));
    }
  });
}

/** Seek requests are mirrored between the audience and presenter windows. */
const SEEK_CHANNEL = "sellerpilot-deck-seek";

/**
 * Demo video inside a slide.
 *  - live deck: plays from 0 when its slide becomes active (with sound if `sound`)
 *  - still renders (thumbnails, PDF): poster image
 */
export function DeckVideo({
  src,
  poster,
  label,
  loop = false,
  sound = false,
  cues = false,
}: {
  src: string;
  poster: string;
  label: string;
  loop?: boolean;
  sound?: boolean;
  /** This video drives the slide's `[data-from]` cues. */
  cues?: boolean;
}) {
  const { active, still, index, near } = useDeck();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (active) {
      video.currentTime = 0;
      // Only the audience window plays sound; the presenter preview stays muted.
      video.muted = !sound || !!video.closest(".dk-presenter");
      video.play().catch(() => {
        // Autoplay with sound needs a prior user gesture; fall back to muted.
        video.muted = true;
        video.play().catch(() => {});
      });
    } else {
      video.pause();
    }
  }, [active, sound]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !cues) return;
    let raf = 0;
    const loopSync = () => {
      syncCues(video);
      raf = requestAnimationFrame(loopSync);
    };
    const onPlay = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loopSync);
    };
    const onStop = () => {
      cancelAnimationFrame(raf);
      syncCues(video);
    };
    const onSeeked = () => syncCues(video);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onStop);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("timeupdate", onSeeked);
    syncCues(video);
    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onStop);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("timeupdate", onSeeked);
    };
  }, [cues]);

  // Clicking any `[data-seek]` element of the slide jumps the video to that moment.
  useEffect(() => {
    const video = ref.current;
    const slide = video?.closest<HTMLElement>(".dk-slide");
    if (!video || !slide || !cues) return;
    const seek = (time: number) => {
      video.currentTime = time;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    };
    const channel = new BroadcastChannel(SEEK_CHANNEL);
    channel.onmessage = (event: MessageEvent<{ index: number; time: number }>) => {
      if (event.data?.index === index && slide.classList.contains("is-active")) {
        seek(event.data.time);
      }
    };
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element).closest<HTMLElement>("[data-seek]");
      if (!target || !slide.contains(target)) return;
      // Keep the click from advancing the deck.
      event.stopPropagation();
      target.blur();
      const time = Number(target.dataset.seek);
      seek(time);
      channel.postMessage({ index, time });
    };
    slide.addEventListener("click", onClick);
    return () => {
      slide.removeEventListener("click", onClick);
      channel.close();
    };
  }, [cues, index]);

  // `data-video` lets the PowerPoint export place the real clip over this poster.
  if (still) return <img src={poster} alt={label} data-video={src} />;
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop={loop}
      playsInline
      // Only slides on or next to the screen download their clip, so slide images are not starved.
      preload={near ? "auto" : "none"}
      aria-label={label}
    />
  );
}
