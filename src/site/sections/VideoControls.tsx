export function VideoControls({
  playing,
  muted,
  onTogglePlay,
  onToggleMuted,
  showSound,
}: {
  playing: boolean;
  muted: boolean;
  onTogglePlay: () => void;
  onToggleMuted?: () => void;
  showSound?: boolean;
}) {
  return (
    <div className="sp-vcontrols">
      <button type="button" onClick={onTogglePlay} aria-label={playing ? "Tạm dừng" : "Phát"}>
        {playing ? (
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
            <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5Z" />
          </svg>
        )}
      </button>
      {showSound && onToggleMuted && (
        <button
          type="button"
          className="sp-vcontrols__sound"
          onClick={onToggleMuted}
          aria-pressed={!muted}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 6h2.5L8 3v10L4.5 10H2z" />
            {muted ? (
              <path
                d="m10.5 6 3.5 4m0-4-3.5 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            ) : (
              <path
                d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.3 3.6a6 6 0 0 1 0 8.8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            )}
          </svg>
          {muted ? "Bật tiếng" : "Tắt tiếng"}
        </button>
      )}
    </div>
  );
}
