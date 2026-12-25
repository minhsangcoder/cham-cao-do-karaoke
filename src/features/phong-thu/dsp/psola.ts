// Đổi cao độ giọng hát mà giữ nguyên chất giọng và nhịp (TD-PSOLA): cắt giọng thành từng chu kỳ dây thanh rồi xếp lại thưa hay dày hơn.
// Chỗ không có cao độ (hơi, "s", "x") được giữ nguyên từng mẫu.
import { HOP } from './pitch.ts';

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/** Giá trị đường cao độ (MIDI) ở mẫu i, nội suy giữa hai khung, chỉ trong đoạn có giọng [a, b). */
function lineAt(line: Float32Array, a: number, b: number, i: number, fr: number) {
  const p = i / fr, k = Math.max(a, Math.min(b - 1, Math.floor(p))), q = Math.min(b - 1, k + 1), t = Math.max(0, Math.min(1, p - k));
  return line[k] + (line[q] - line[k]) * t;
}

/** Tìm mốc mỗi chu kỳ trong [s0, s1): bắt đầu ở đỉnh to nhất rồi lần sang hai bên bằng chỗ sóng giống nhau nhất. */
function pitchMarks(x: Float32Array, s0: number, s1: number, period: (i: number) => number): number[] {
  let top = 0, at = (s0 + s1) >> 1;
  const m0 = s0 + (s1 - s0) * 0.2, m1 = s0 + (s1 - s0) * 0.8;
  for (let i = Math.floor(m0); i < m1; i++) if (Math.abs(x[i]) > top) { top = Math.abs(x[i]); at = i; }
  const walk = (dir: 1 | -1) => {
    const out: number[] = []; let c = at;
    for (;;) {
      const P = period(c), half = Math.round(P * 0.6), base = Math.round(c), lo = Math.floor(P * 0.84), hi = Math.ceil(P * 1.19);
      if (dir > 0 ? c + P * 0.6 > s1 : c - P * 0.6 < s0) break;
      const score = (d: number) => {
        let ab = 0, bb = 1e-9; const o = base + dir * d;
        for (let j = -half; j <= half; j += 2) { const u = x[base + j] || 0, v = x[o + j] || 0; ab += u * v; bb += v * v; }
        return ab / Math.sqrt(bb) * (1 - 0.25 * Math.abs(d - P) / P);
      };
      let bd = Math.round(P), bs = -Infinity;
      for (let d = lo; d <= hi; d += 2) { const s = score(d); if (s > bs) { bs = s; bd = d; } }
      for (const d of [bd - 1, bd + 1]) { const s = score(d); if (s > bs) { bs = s; bd = d; } }
      const l = score(bd - 1), r = score(bd + 1), den = l - 2 * bs + r;
      const step = bs > 0 ? bd + (den < 0 ? Math.max(-0.5, Math.min(0.5, 0.5 * (l - r) / den)) : 0) : P;
      c = c + dir * step - (c - base); // mốc thật nằm cạnh mẫu nguyên base
      if (c < s0 || c > s1) break;
      out.push(c);
    }
    return out;
  };
  return [...walk(-1).reverse(), at, ...walk(1)];
}

const TAPS = 12, PH = 128;
/** Bảng sinc có cửa sổ để đặt chu kỳ vào vị trí lẻ (không bị mờ tiếng cao). */
const SINC = Array.from({ length: PH + 1 }, (_, p) => {
  const h = Float64Array.from({ length: TAPS }, (_, i) => { const t = i - (TAPS / 2 - 1) - p / PH, w = Math.abs(t) < TAPS / 2 ? 0.5 + 0.5 * Math.cos(Math.PI * t / (TAPS / 2)) : 0; return (Math.abs(t) < 1e-9 ? 1 : Math.sin(Math.PI * t) / (Math.PI * t)) * w; });
  const s = h.reduce((a, b) => a + b, 0); return h.map(v => v / s);
});

/** from: cao độ gốc, to: cao độ mới (số MIDI theo khung HOP, NaN là không có giọng). Trả bản mới cùng độ dài. */
export function shiftPitch(x: Float32Array, sr: number, from: Float32Array, to: Float32Array, onProg?: (p: number) => void): Float32Array {
  const out = x.slice(), fr = sr * HOP, n = from.length;
  for (let a = 0; a < n;) {
    if (isNaN(from[a])) { a++; continue; }
    let b = a; while (b < n && !isNaN(from[b])) b++;
    let moved = false; for (let f = a; f < b && !moved; f++) moved = Math.abs(to[f] - from[f]) > 0.02;
    if (moved) renderRun(x, out, sr, fr, from, to, a, b);
    onProg?.(b / n); a = b;
  }
  return out;
}

function renderRun(x: Float32Array, out: Float32Array, sr: number, fr: number, from: Float32Array, to: Float32Array, a: number, b: number) {
  const s0 = Math.max(0, Math.round((a - 0.5) * fr)), s1 = Math.min(x.length, Math.round((b - 0.5) * fr));
  const marks = pitchMarks(x, s0, s1, i => sr / hz(lineAt(from, a, b, i, fr)));
  if (marks.length < 4) return;
  const pad = Math.ceil(sr / 60), o0 = Math.max(0, s0 - pad), o1 = Math.min(x.length, s1 + pad), y = new Float64Array(o1 - o0), w = new Float64Array(o1 - o0);
  const last = marks.length - 1;
  let ts = marks[0], j = 0;
  while (ts <= marks[last] + 1) {
    while (j < last && Math.abs(marks[j + 1] - ts) <= Math.abs(marks[j] - ts)) j++;
    const L = j > 0 ? marks[j] - marks[j - 1] : marks[1] - marks[0], R = j < last ? marks[j + 1] - marks[j] : marks[last] - marks[last - 1];
    const D = marks[j] - ts, dI = Math.floor(D), h = SINC[Math.round((D - dI) * PH)], n0 = Math.max(o0, Math.ceil(ts - L)), n1 = Math.min(o1 - 1, Math.floor(ts + R));
    for (let i = n0; i <= n1; i++) {
      const u = i - ts, win = 0.5 + 0.5 * Math.cos(Math.PI * (u < 0 ? u / L : u / R)); let s = 0;
      const o = i + dI - (TAPS / 2 - 1); for (let k = 0; k < TAPS; k++) s += h[k] * (x[o + k] || 0);
      y[i - o0] += win * s; w[i - o0] += win;
    }
    ts += sr / hz(lineAt(to, a, b, ts, fr));
  }
  // Ráp vào bản gốc: hai đầu đoạn hòa dần trong khoảng một chu kỳ
  const e0 = marks[0], e1 = marks[last], f0 = marks[1] - marks[0], f1 = marks[last] - marks[last - 1];
  for (let i = Math.max(o0, Math.floor(e0 - f0)); i < Math.min(o1, e1 + f1); i++) {
    const q = w[i - o0]; if (q < 1e-3) continue;
    const g = Math.max(0, Math.min(1, (i - e0 + f0) / f0, (e1 + f1 - i) / f1)), k = g * g * (3 - 2 * g);
    out[i] = x[i] * (1 - k) + k * y[i - o0] / Math.max(q, 0.35);
  }
}
