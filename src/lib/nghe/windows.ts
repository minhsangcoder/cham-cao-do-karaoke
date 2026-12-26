// Cắt bài thành các cửa sổ cho mô hình dò phách rồi ghép điểm lại. Mỗi cửa sổ 30 giây, hai mép bỏ 6 khung vì ở đó AI thiếu ngữ cảnh.
import { MELS } from './features.ts';

const LEN = 1500, EDGE = 6;
export interface Win { at: number; len: number }

/** Các cửa sổ phủ hết `frames` khung. at có thể âm: phần nhô ra ngoài bài để trống. */
export function windows(frames: number): Win[] {
  const out: Win[] = [];
  for (let a = -EDGE; a < frames - EDGE; a += LEN - 2 * EDGE) out.push({ at: a, len: Math.min(LEN, frames + 2 * EDGE) });
  if (out.length > 1) out[out.length - 1].at = frames - LEN + EDGE; // cửa sổ cuối lùi lại cho đủ 30 giây
  return out;
}

export function cut(mel: Float32Array, w: Win): Float32Array {
  const x = new Float32Array(w.len * MELS), a = Math.max(0, w.at), b = Math.min(mel.length / MELS, w.at + w.len);
  x.set(mel.subarray(a * MELS, b * MELS), (a - w.at) * MELS);
  return x;
}

/** Ghép điểm từng cửa sổ thành một dãy dài cả bài. Chỗ hai cửa sổ chồng nhau thì lấy cửa sổ trước. */
export function join(parts: Float32Array[], wins: Win[], frames: number): Float32Array {
  const out = new Float32Array(frames);
  for (let i = wins.length - 1; i >= 0; i--) {
    const { at, len } = wins[i];
    for (let k = EDGE; k < len - EDGE; k++) if (at + k >= 0 && at + k < frames) out[at + k] = parts[i][k];
  }
  return out;
}
