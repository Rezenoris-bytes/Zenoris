/** HH:MM:SS:FF at 24 fps — the vocabulary of an edit timeline. */
export function timecode(totalFrames: number, fps = 24) {
  const f = Math.max(0, Math.floor(totalFrames));
  const frames = f % fps;
  const secs = Math.floor(f / fps);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(secs / 3600))}:${pad(Math.floor(secs / 60) % 60)}:${pad(secs % 60)}:${pad(frames)}`;
}

/** Decorative per-section timecode: section n starts n × 12 s into the "edit". */
export const sectionTimecode = (index: number) => timecode(index * 12 * 24);
