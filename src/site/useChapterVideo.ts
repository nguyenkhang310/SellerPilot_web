import { useCallback, useEffect, useRef, useState } from "react";
import type { DemoVideo } from "./content";

export interface PlayRequest {
  video: DemoVideo["id"];
  chapter: number;
  unmute?: boolean;
}

export const PLAY_EVENT = "sp:play-chapter";

/** Ask a demo video elsewhere on the page to jump to a chapter (must run inside a click). */
export function requestChapter(detail: PlayRequest) {
  window.dispatchEvent(new CustomEvent<PlayRequest>(PLAY_EVENT, { detail }));
}

/**
 * Drives a chaptered demo video: autoplay while visible, active chapter tracking,
 * per-chapter progress bars (written straight to the DOM each frame) and seeking.
 */
export function useChapterVideo(demo: DemoVideo) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  const ends = demo.chapters.map((c, i) => demo.chapters[i + 1]?.start ?? demo.duration);

  // Progress loop while playing.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let raf = 0;
    const update = () => {
      const t = video.currentTime;
      let index = demo.chapters.findIndex((c, i) => t >= c.start && t < ends[i]);
      if (index < 0) index = demo.chapters.length - 1;
      if (index !== activeRef.current) {
        activeRef.current = index;
        setActive(index);
      }
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        const c = demo.chapters[i];
        const fill = i < index ? 1 : i > index ? 0 : (t - c.start) / (ends[i] - c.start);
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, fill))})`;
      });
    };
    const loop = () => {
      update();
      raf = requestAnimationFrame(loop);
    };
    const onPlay = () => {
      setPlaying(true);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };
    const onPause = () => {
      setPlaying(false);
      cancelAnimationFrame(raf);
      update();
    };
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("seeked", update);
    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("seeked", update);
    };
  }, [demo]);

  // Autoplay (muted) only while on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const seek = useCallback(
    (index: number) => {
      const video = videoRef.current;
      if (!video) return;
      video.currentTime = demo.chapters[index].start + 0.01;
      video.play().catch(() => {});
    },
    [demo],
  );

  const toggleMuted = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) video.play().catch(() => {});
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }, []);

  // Cross-section requests, e.g. "Nghe thử Live Control".
  useEffect(() => {
    const onRequest = (event: Event) => {
      const { detail } = event as CustomEvent<PlayRequest>;
      const video = videoRef.current;
      if (!video || detail.video !== demo.id) return;
      if (detail.unmute) {
        video.muted = false;
        setMuted(false);
      }
      seek(detail.chapter);
    };
    window.addEventListener(PLAY_EVENT, onRequest);
    return () => window.removeEventListener(PLAY_EVENT, onRequest);
  }, [demo, seek]);

  return { videoRef, barsRef, active, muted, playing, seek, toggleMuted, togglePlay };
}
