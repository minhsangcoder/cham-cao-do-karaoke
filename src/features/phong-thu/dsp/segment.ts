// Cắt đường cao độ thành từng nốt hát. Mỗi nốt là một khối trên bảng nốt, đóng tune kéo cả khối về đúng chỗ.
import { HOP, type Track } from './pitch.ts';

/** a, b: khung đầu và cuối (không gồm b); center: cao độ giữa của nốt; weight: giây có giọng, nốt dài và to nặng hơn. */
export interface VNote { a: number; b: number; center: number; weight: number }

const med = (v: number[]) => { const b = [...v].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : NaN; };

/** Phần lẻ chung của cả bài (-0,5..0,5 nửa cung): giọng đang cao hay thấp hơn lưới 12 nốt bao nhiêu. */
export function tuningOf(midi: Float32Array) {
  let s = 0, c = 0;
  for (let i = 1; i < midi.length; i++) {
    const v = midi[i]; if (isNaN(v) || isNaN(midi[i - 1]) || Math.abs(v - midi[i - 1]) > 0.15) continue; // chỉ lấy chỗ giọng đang giữ
    s += Math.sin(2 * Math.PI * v); c += Math.cos(2 * Math.PI * v);
  }
  return Math.atan2(s, c) / (2 * Math.PI);
}

const SWITCH = 3.5; // đổi nốt phải "đáng": khoảng 40–50 ms lệch hẳn sang nốt khác, để rung giọng không bị cắt vụn

export function segment({ midi, level }: Track): VNote[] {
  const off = tuningOf(midi), out: VNote[] = [];
  for (let i = 0; i < midi.length;) {
    if (isNaN(midi[i])) { i++; continue; }
    let j = i; while (j < midi.length && !isNaN(midi[j])) j++;
    cutRun(midi, level, i, j, off, out);
    i = j;
  }
  return out;
}

/** Tìm chuỗi nốt khớp nhất trong một đoạn giọng liền [a, b) bằng quy hoạch động trên lưới nửa cung. */
function cutRun(midi: Float32Array, level: Float32Array, a: number, b: number, off: number, out: VNote[]) {
  let lo = Infinity, hi = -Infinity;
  for (let f = a; f < b; f++) { lo = Math.min(lo, midi[f]); hi = Math.max(hi, midi[f]); }
  const s0 = Math.floor(lo - off), S = Math.ceil(hi - off) - s0 + 1, n = b - a;
  const back = new Uint8Array(n * S), cost = new Float64Array(S);
  for (let f = 0; f < n; f++) {
    let bi = 0; for (let s = 1; s < S; s++) if (cost[s] < cost[bi]) bi = s;
    const jump = cost[bi] + SWITCH;
    for (let s = 0; s < S; s++) {
      const stay = cost[s] <= jump || f === 0; back[f * S + s] = stay ? s : bi;
      cost[s] = (stay ? cost[s] : jump) + Math.min(2, Math.max(0, Math.abs(midi[a + f] - s0 - s - off) - 0.2));
    }
  }
  let s = 0; for (let k = 1; k < S; k++) if (cost[k] < cost[s]) s = k;
  const path = new Uint8Array(n);
  for (let f = n - 1; f >= 0; f--) { path[f] = s; s = back[f * S + s]; }
  for (let i = 0; i < n;) {
    let j = i; while (j < n && path[j] === path[i]) j++;
    const cut = j - i > 14 ? 3 : 0, body: number[] = []; let w = 0;
    for (let f = i + cut; f < j - cut; f++) body.push(midi[a + f]);
    for (let f = i; f < j; f++) w += HOP * Math.min(1, Math.pow(10, (level[a + f] + 45) / 40));
    out.push({ a: a + i, b: a + j, center: med(body), weight: w });
    i = j;
  }
}
