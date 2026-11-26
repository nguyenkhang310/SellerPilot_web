/**
 * Loudness of clips/live-intro.mp4 sampled 30 times per second (0-100), measured
 * offline with ffmpeg (RMS, -45 dB maps to 0 and -12 dB to 100). Drives the
 * sound-reactive colours on the Live Control slide without touching the audio path.
 */
export const LIVE_INTRO_FPS = 30;

export const LIVE_INTRO_LEVELS = [
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 44, 85, 81, 74,
  60, 42, 14, 0, 0, 25, 34, 80, 88, 94, 91, 60, 76, 100, 94, 92, 89, 85, 79, 60, 0, 0, 0, 0, 0, 0,
  0, 29, 90, 87, 67, 63, 17, 93, 83, 81, 50, 0, 89, 90, 92, 93, 88, 67, 70, 93, 87, 73, 0, 94, 94,
  78, 69, 65, 71, 88, 91, 87, 80, 42, 35, 85, 71, 0, 6, 82, 100, 91, 65, 56, 70, 80, 79, 75, 73, 57,
  50, 85, 88, 82, 90, 91, 90, 91, 90, 66, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
];
