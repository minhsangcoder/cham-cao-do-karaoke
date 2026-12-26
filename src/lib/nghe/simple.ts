// Đoán hợp âm không cần AI: so độ mạnh 12 nốt ở từng phách với mẫu hợp âm trưởng/thứ, ưu tiên hợp âm trong tông. Dùng khi không tải được mô hình.
import { NAMES } from '../audio.ts';
import type { Key } from '../key.ts';
import type { Chord } from './chords.ts';

const triad = (root: number, minor: boolean) => [root, (root + (minor ? 3 : 4)) % 12, (root + 7) % 12];
export const chordName = (root: number, minor: boolean) => NAMES[root] + (minor ? 'm' : '');

/** Trung bình chroma trong khoảng [t0, t1). */
function avgChroma(ch: Float32Array[], hop: number, t0: number, t1: number) {
  const a = Math.max(0, Math.floor(t0 / hop)), b = Math.min(ch.length, Math.max(a + 1, Math.floor(t1 / hop)));
  const s = new Array(12).fill(0);
  for (let i = a; i < b; i++) for (let k = 0; k < 12; k++) s[k] += ch[i][k];
  const tot = s.reduce((x, y) => x + y, 0) || 1;
  return s.map(v => v / tot);
}

/** Mỗi 2 phách đoán một hợp âm rồi gộp các đoạn liền nhau giống nhau. */
export function detectChords(chroma: Float32Array[], bass: Float32Array[], hop: number, beats: number[], key: Key, end: number): Chord[] {
  const step = 2, segs: Chord[] = [];
  const grid = beats.length > 4 ? beats : Array.from({ length: Math.ceil(end / 0.5) }, (_, i) => i * 0.5);
  let prev = -1;
  for (let i = 0; i + 1 < grid.length; i += step) {
    const t0 = grid[i], t1 = grid[Math.min(grid.length - 1, i + step)];
    const c = avgChroma(chroma, hop, t0, t1), b = avgChroma(bass, hop, t0, t1);
    if (c.every(v => Math.abs(v - 1 / 12) < 0.01)) continue; // im lặng
    let best = -1, bs = -Infinity;
    for (let r = 0; r < 12; r++) for (const minor of [false, true]) {
      const tn = triad(r, minor);
      let s = tn.reduce((x, k) => x + c[k], 0) - 0.5 * c.reduce((x, v, k) => tn.includes(k) ? x : x + v, 0) / 3;
      s += 0.25 * b[r];                                   // nốt trầm trùng gốc hợp âm
      if (tn.every(k => key.scale.includes(k))) s += 0.06; // hợp âm trong tông
      if (r * 2 + (minor ? 1 : 0) === prev) s += 0.03;     // giữ hợp âm cũ nếu ngang nhau
      if (s > bs) { bs = s; best = r * 2 + (minor ? 1 : 0); }
    }
    prev = best;
    const root = best >> 1, minor = (best & 1) === 1;
    const last = segs[segs.length - 1];
    if (last && last.root === root && last.minor === minor && Math.abs(last.t1 - t0) < 0.05) last.t1 = t1;
    else segs.push({ t0, t1, root, minor, name: chordName(root, minor), notes: triad(root, minor) });
  }
  return segs;
}
