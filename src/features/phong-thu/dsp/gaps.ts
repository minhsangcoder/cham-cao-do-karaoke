// Nhận ra chỗ đang hát, tiếng lấy hơi và khoảng nghỉ, rồi hạ nhỏ tiếng thở và tiếng lặt vặt ở khoảng nghỉ.
import { Biquad, coef } from '../../../lib/dsp/biquad.ts';
import { HOP, type Track } from './pitch.ts';

export const SING = 0, BREATH = 1, REST = 2;
export interface Zones { kind: Uint8Array; quiet: Uint8Array; floor: number; loud: number }

const pct = (a: ArrayLike<number>, p: number) => { const b = Array.from(a).filter(v => v > -95).sort((x, y) => x - y); return b.length ? b[Math.min(b.length - 1, Math.floor(b.length * p))] : -95; };

/** Mức to (dB) từng khung 10 ms sau khi cắt trầm. */
function levels(x: Float32Array, sr: number, n: number): Float32Array {
  const f = new Biquad(coef('hp', 120, sr)), hop = sr * HOP, out = new Float32Array(n).fill(-120); let i = 0;
  for (let k = 0; k < n; k++) { const e = Math.min(x.length, Math.round((k + 0.5) * hop)); let s = 0; const c = e - i; for (; i < e; i++) { const v = f.run(x[i]); s += v * v; } if (c > 0) out[k] = 10 * Math.log10(s / c + 1e-12); }
  return out;
}

export function findZones(x: Float32Array, sr: number, { midi }: Track): Zones {
  const n = midi.length, lv = levels(x, sr, n), kind = new Uint8Array(n).fill(REST), quiet = new Uint8Array(n);
  const voiced: number[] = []; for (let i = 0; i < n; i++) if (!isNaN(midi[i])) voiced.push(lv[i]);
  const loud = pct(voiced.length ? voiced : lv, 0.8), floor = pct(lv, 0.08), mid = Math.max(loud - 24, floor + 6);
  for (let i = 0; i < n; i++) if (!isNaN(midi[i])) kind[i] = SING;
  // Phụ âm dính liền chữ hát: đi ra hai bên khi còn đủ to, trước tối đa 0,26 giây, sau 0,2 giây; luôn chừa 40 ms
  for (let i = 0; i < n; i++) {
    if (isNaN(midi[i])) continue;
    if (i === 0 || isNaN(midi[i - 1])) for (let k = 1; k <= 26 && i - k >= 0 && kind[i - k] !== SING; k++) { if (k > 4 && lv[i - k] < mid) break; kind[i - k] = SING; }
    if (i === n - 1 || isNaN(midi[i + 1])) for (let k = 1; k <= 20 && i + k < n && isNaN(midi[i + k]); k++) { if (k > 6 && lv[i + k] < mid - 4) break; kind[i + k] = SING; }
  }
  for (let i = 0; i < n;) { // phần còn lại: kéo dài từ 0,12 giây và to hơn nền là tiếng thở; lỗ rất ngắn giữa hai chữ thì coi như đang hát
    if (kind[i] === SING) { i++; continue; }
    let j = i; while (j < n && kind[j] !== SING) j++;
    if (j - i < 5 && i > 0 && j < n) kind.fill(SING, i, j);
    else for (let a = i; a < j;) { let b = a; while (b < j && lv[b] > floor + 7) b++; if (b - a >= 12) kind.fill(BREATH, a, b); a = Math.max(b, a + 1); }
    i = j;
  }
  for (let i = 0; i < n; i++) { let ok = kind[i] === REST && lv[i] > -90; for (let k = -4; k <= 4 && ok; k++) if (i + k >= 0 && i + k < n && kind[i + k] !== REST) ok = false; quiet[i] = ok ? 1 : 0; }
  return { kind, quiet, floor, loud };
}

/** Hạ tiếng thở (breath 0–100) và khoảng nghỉ (rest 0–100), lên xuống mượt để không nghe bị cắt. */
export function duckGaps(x: Float32Array, sr: number, z: Zones, breath: number, rest: number): Float32Array {
  const n = z.kind.length, hop = sr * HOP, out = new Float32Array(x.length), gb = Math.pow(10, -0.3 * breath / 20), gr = Math.pow(10, -0.36 * rest / 20);
  const want = new Float32Array(n + 1); for (let i = 0; i < n; i++) want[i] = z.kind[i] === SING ? 1 : z.kind[i] === BREATH ? Math.max(gb, 0.02) : Math.min(gr, breath > 0 ? 1 : 1);
  for (let i = n - 1; i >= 0; i--) want[i] = Math.max(want[i], want[i + 1] * 0.45); // mở sớm trước khi vào chữ
  let g = want[0]; const up = 1 - Math.exp(-1 / (sr * 0.004)), down = 1 - Math.exp(-1 / (sr * 0.045));
  for (let i = 0; i < x.length; i++) { const t = want[Math.min(n - 1, Math.round(i / hop))]; g += (t - g) * (t > g ? up : down); out[i] = x[i] * g; }
  return out;
}
