import { useCallback, useEffect, useRef, useState } from "react";

const CHANNEL = "sellerpilot-deck";

function clamp(i: number, total: number) {
  return Math.min(total - 1, Math.max(0, i));
}

function indexFromHash(total: number) {
  const match = window.location.hash.match(/\/(\d+)$/);
  return match ? clamp(parseInt(match[1], 10) - 1, total) : 0;
}

/**
 * Current slide index, persisted in the hash (`#slides/3`) and mirrored between the
 * audience window and the presenter window through a BroadcastChannel.
 */
export function useDeckNav(total: number, route: "#slides" | "#presenter") {
  const [index, setIndex] = useState(() => indexFromHash(total));
  const indexRef = useRef(index);
  const channelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL);
    channelRef.current = channel;
    channel.onmessage = (event: MessageEvent<{ type: string; index: number }>) => {
      if (event.data?.type === "goto") {
        indexRef.current = event.data.index;
        setIndex(event.data.index);
      }
    };
    return () => channel.close();
  }, []);

  // Manual hash edits / links such as `#slides/7`.
  useEffect(() => {
    const onHashChange = () => {
      const next = indexFromHash(total);
      indexRef.current = next;
      setIndex(next);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [total]);

  useEffect(() => {
    window.history.replaceState(null, "", `${window.location.search || ""}${route}/${index + 1}`);
  }, [index, route]);

  const go = useCallback(
    (target: number) => {
      const next = clamp(target, total);
      if (next === indexRef.current) return;
      indexRef.current = next;
      setIndex(next);
      channelRef.current?.postMessage({ type: "goto", index: next });
    },
    [total],
  );

  const next = useCallback(() => go(indexRef.current + 1), [go]);
  const prev = useCallback(() => go(indexRef.current - 1), [go]);

  return { index, go, next, prev };
}
