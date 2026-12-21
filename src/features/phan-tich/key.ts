// Đoán tông bài hát từ phân bố 12 nốt (hồ sơ Krumhansl–Kessler).
import { NAMES, SOL } from '../../lib/audio';

const MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MIN = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];

export interface Key { tonic: number; minor: boolean; score: number; name: string; short: string; scale: number[] }

function corr(a: number[], b: number[]) {
  const ma = a.reduce((x, y) => x + y, 0) / 12, mb = b.reduce((x, y) => x + y, 0) / 12;
  let s = 0, sa = 0, sb = 0;
  for (let i = 0; i < 12; i++) { s += (a[i] - ma) * (b[i] - mb); sa += (a[i] - ma) ** 2; sb += (b[i] - mb) ** 2; }
  return sa && sb ? s / Math.sqrt(sa * sb) : 0;
}

/** Tên tông kiểu Việt: "La thứ (Am)", "Đô trưởng (C)". */
export const keyName = (tonic: number, minor: boolean) => `${SOL[tonic]} ${minor ? 'thứ' : 'trưởng'} (${NAMES[tonic]}${minor ? 'm' : ''})`;

/** Các nốt trong gam (số 0..11). */
export const scaleOf = (tonic: number, minor: boolean) => (minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map(i => (tonic + i) % 12);

/** weights: độ mạnh tổng của từng nốt 0..11 (Đô..Si). Trả về các tông xếp từ khớp nhất. */
export function detectKeys(weights: number[]): Key[] {
  const out: Key[] = [];
  for (let t = 0; t < 12; t++) for (const minor of [false, true]) {
    const prof = (minor ? MIN : MAJ).map((_, i) => (minor ? MIN : MAJ)[(i - t + 12) % 12]);
    out.push({ tonic: t, minor, score: corr(weights, prof), name: keyName(t, minor), short: NAMES[t] + (minor ? 'm' : ''), scale: scaleOf(t, minor) });
  }
  return out.sort((a, b) => b.score - a.score);
}

/** Giọng lệch nhạc đệm bao nhiêu nửa cung: với mỗi cách dời, xem nốt giọng hát có trùng nốt đang vang trong nhạc đệm
 * cùng lúc đó không (so từng nốt theo thời gian). Ưu tiên 0 (đúng tông), chỉ nhận dời khi khớp hơn hẳn. */
export function voiceShift(notes: { t0: number; t1: number; midi: number }[], chroma: Float32Array[], hop: number) {
  const local = notes.map(n => {
    const a = Math.floor(n.t0 / hop), b = Math.min(chroma.length, Math.max(a + 1, Math.floor(n.t1 / hop)));
    const acc = new Array(12).fill(0);
    for (let i = a; i < b; i++) for (let j = 0; j < 12; j++) acc[j] += chroma[i][j];
    const tot = acc.reduce((x, y) => x + y, 0) || 1;
    return acc.map(v => v / tot);
  });
  const score = (s: number) => notes.reduce((t, n, i) => t + (n.t1 - n.t0) * local[i][(((n.midi + s) % 12) + 12) % 12], 0);
  let best = 0, bs = score(0);
  for (let s = -6; s <= 5; s++) if (s && score(s) > bs * 1.2) { best = s; bs = score(s); }
  return best;
}
