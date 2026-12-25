// Nhận xét riêng giọng hát (không so với nhạc, vì web không đọc được tiếng của video YouTube): giữ nốt, đúng phím, quãng, tông.
import { detectKeys, type Key } from '../../lib/key';
import { segmentNotes } from '../../lib/notes';

export const HOP = 0.02;  // giây mỗi khung của đường cao độ
const LONG = 0.3;         // giây: nốt dài chừng này mới xét có giữ vững không
const STEADY = 0.35;      // nửa cung: dao động trong nốt dưới mức này là vững (rung giọng nhẹ vẫn đạt)

export interface SingSummary {
  steady: number | null;  // % nốt dài được giữ vững
  off: number;            // lệch trung bình so với phím đàn gần nhất, cent
  low: number; high: number;
  key: Key | null;
  first: number;          // giây bắt đầu hát, tính từ lúc nhạc chạy
}

/** track: cao độ (số MIDI) mỗi HOP giây, NaN là im lặng. Trả về null nếu hát dưới 3 giây. */
export function summarize(track: Float32Array): SingSummary | null {
  const notes = segmentNotes(track, HOP);
  const len = (n: { t0: number; t1: number }) => n.t1 - n.t0, dur = notes.reduce((s, n) => s + len(n), 0);
  if (dur < 3) return null;
  let kept = 0, long = 0;
  for (const n of notes) {
    if (len(n) < LONG) continue;
    const a = Math.round(n.t0 / HOP), b = Math.round(n.t1 / HOP), cut = Math.round((b - a) * 0.15); // bỏ lúc vào và nhả nốt
    const x = track.slice(a + cut, b - cut), mean = x.reduce((s, v) => s + v, 0) / x.length;
    long++; if (Math.sqrt(x.reduce((s, v) => s + (v - mean) ** 2, 0) / x.length) < STEADY) kept++;
  }
  const w = new Array(12).fill(0);
  for (const n of notes) w[((Math.round(n.midi) % 12) + 12) % 12] += len(n);
  // Quãng: bỏ 2% nốt ngoài cùng mỗi phía, thường là micro bắt nhầm
  const by = [...notes].sort((x, y) => x.midi - y.midi), at = (q: number) => { let s = 0; for (const n of by) { s += len(n); if (s >= q * dur) return n.midi; } return by[by.length - 1].midi; };
  return {
    steady: long >= 3 ? Math.round(kept / long * 100) : null,
    off: Math.round(notes.reduce((s, n) => s + Math.abs(n.midi - Math.round(n.midi)) * len(n), 0) / dur * 100),
    low: Math.round(at(0.02)), high: Math.round(at(0.98)),
    key: w.filter(v => v > 0.2).length >= 4 ? detectKeys(w)[0] : null,
    first: notes[0].t0,
  };
}
