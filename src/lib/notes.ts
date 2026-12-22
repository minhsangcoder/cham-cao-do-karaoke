// Cắt đường cao độ (số MIDI theo từng khung) thành các nốt. Dùng ở So với ca sĩ và Phân tích bài hát.

export interface SNote { t0: number; t1: number; midi: number }

const med = (a: number[]) => { const b = [...a].sort((x, y) => x - y); return b[b.length >> 1]; };

/** Cắt đường cao độ thành các nốt (đoạn giọng giữ gần một cao độ). */
export function segmentNotes(midi: Float32Array, hop: number, minDur = 0.12): SNote[] {
  const out: SNote[] = [];
  let s = -1; let buf: number[] = [];
  const flush = (end: number) => {
    if (s >= 0 && (end - s) * hop >= minDur) out.push({ t0: s * hop, t1: end * hop, midi: med(buf) });
    s = -1; buf = [];
  };
  for (let i = 0; i < midi.length; i++) {
    const v = midi[i];
    if (isNaN(v)) { flush(i); continue; }
    if (s < 0) { s = i; buf = [v]; continue; }
    const m = med(buf.slice(-8));
    if (Math.abs(v - m) > 0.6) {
      // đổi nốt chỉ khi 3 khung tiếp theo cũng lệch (bỏ qua rung giọng)
      let stable = true;
      for (let k = 1; k <= 2; k++) if (isNaN(midi[i + k]) || Math.abs(midi[i + k] - m) <= 0.6) stable = false;
      if (stable) { flush(i); s = i; buf = [v]; continue; }
    }
    buf.push(v);
  }
  flush(midi.length);
  return out;
}

/** Nốt (số MIDI có phần lẻ) ở giây `t` của một đường cao độ chia khung đều `hop` giây: trung vị các khung quanh đó, null nếu im lặng. */
export function pitchAt(arr: ArrayLike<number | null>, hop: number, t: number): number | null {
  const i = Math.round(t / hop), vals: number[] = [];
  for (let k = i - 2; k <= i + 2; k++) { const v = k >= 0 && k < arr.length ? arr[k] : null; if (v != null && !isNaN(v)) vals.push(v); }
  if (!vals.length) return null;
  vals.sort((a, b) => a - b);
  return vals[vals.length >> 1];
}

/** Các nốt (làm tròn) đã xuất hiện từ đầu tới giây `t`. */
export function notesUntil(arr: ArrayLike<number | null>, hop: number, t: number): number[] {
  const set = new Set<number>(), end = Math.min(arr.length, Math.round(t / hop));
  for (let i = 0; i < end; i++) { const v = arr[i]; if (v != null && !isNaN(v)) set.add(Math.round(v)); }
  return [...set];
}
