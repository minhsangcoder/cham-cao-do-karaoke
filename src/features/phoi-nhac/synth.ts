// Tự tạo tiếng điện tử bằng công thức (không cần tải file): bass 808, pad, lead, pluck, và các bộ trống máy.
// Mỗi hàm trả về một mảng mẫu ở 44100 Hz; sounds.ts bọc lại thành tiếng cho bàn mix.
export const SR = 44100;
export interface Made { x: Float32Array; loop?: [number, number] } // loop: đoạn lặp để ngân dài, tính bằng giây
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12), TAU = Math.PI * 2;
const make = (sec: number, f: (t: number, i: number) => number) => { const x = new Float32Array(Math.round(sec * SR)); for (let i = 0; i < x.length; i++) x[i] = f(i / SR, i); return x; };

/** Tiếng rè trắng, luôn ra cùng một dãy. */
function noise(seed = 1) { let h = seed * 7919 + 17; return () => (h = h * 16807 % 2147483647) / 1073741823.5 - 1; }
/** Bù góc nhọn của sóng răng cưa để khỏi chói (polyBLEP). */
const blep = (p: number, d: number) => (p < d ? (p /= d, p + p - p * p - 1) : p > 1 - d ? (p = (p - 1) / d, p * p + p + p + 1) : 0);
function saw(f: number, start = 0) { let p = start; const d = f / SR; return () => { const v = 2 * p - 1 - blep(p, d); if ((p += d) >= 1) p -= 1; return v; }; }
function square(f: number, w = 0.5) { let p = 0; const d = f / SR; return () => { let v = p < w ? 1 : -1; v += blep(p, d) - blep((p + 1 - w) % 1, d); if ((p += d) >= 1) p -= 1; return v - (2 * w - 1); }; }
/** Lọc thông thấp 12 dB có cộng hưởng (state variable). */
function lowpass(res = 0.7) { let a = 0, b = 0; return (x: number, f: number) => { const g = Math.tan(Math.PI * Math.min(f, 18000) / SR), k = 1 / res, h = (x - (k + g) * a - b) / (1 + g * (g + k)); const bp = g * h + a, lp = g * bp + b; a = g * h + bp; b = g * bp + lp; return lp; }; }
function highpass(f: number) { const lp = lowpass(0.7); return (x: number) => x - lp(x, f); }
const norm = (x: Float32Array, top = 0.85) => { let p = 1e-9; for (const v of x) p = Math.max(p, Math.abs(v)); for (let i = 0; i < x.length; i++) x[i] *= top / p; return x; };

/** Trộn chéo đuôi vào trước đầu vòng để lặp không nghe chỗ nối. */
function looped(x: Float32Array, from: number, xf = 0.4): Made {
  const a = Math.round(from * SR), n = Math.round(xf * SR), e = x.length - 64;
  for (let i = 0; i < n; i++) { const w = i / n; x[e - n + i] = x[e - n + i] * Math.cos(w * Math.PI / 2) + x[a - n + i] * Math.sin(w * Math.PI / 2); }
  for (let i = 0; i < 64; i++) x[e + i] = x[a + i]; return { x, loop: [a / SR, e / SR] };
}

const TONES: Record<string, (m: number) => Made> = {
  'bass-808': m => { const f = hz(m); let p = 0; return { x: norm(make(3.2, t => { p += f * (1 + 2.2 * Math.exp(-t * 55)) / SR; return Math.tanh(2.1 * Math.sin(TAU * p) * Math.exp(-t * 0.95)) * Math.min(1, t * 900) * Math.min(1, (3.2 - t) * 12); })) }; },
  'bass-sub': m => { const f = hz(m), n = Math.round(1.5 * f) / f; return { x: norm(make(n + 1 / f * Math.ceil(f) + 0.01, t => (Math.sin(TAU * f * t) + 0.18 * Math.sin(TAU * 2 * f * t) + 0.07 * Math.sin(TAU * 3 * f * t)) * Math.min(1, t * 120)), 0.75), loop: [n, n + Math.ceil(f) / f] }; },
  'bass-tong-hop': m => { const a = saw(hz(m)), b = saw(hz(m) * 1.006, 0.3), c = square(hz(m) / 2), lp = lowpass(1.1); return looped(norm(make(2.6, t => Math.tanh(1.3 * lp(a() + b() + c() * 0.6, hz(m) * (3 + 14 * Math.exp(-t * 7))))) ), 1.2); },
  pad: m => { const v = [-0.11, -0.04, 0.05, 0.12].map((d, i) => saw(hz(m + d), i * 0.23)), lp = lowpass(0.6); return looped(norm(make(5, t => lp(v.reduce((s, o) => s + o(), 0), 500 + hz(m) * 1.6 + 260 * Math.sin(TAU * 0.4 * t)) * Math.min(1, t / 0.45))), 2.2, 1.2); },
  supersaw: m => { const v = [-0.21, -0.13, -0.06, 0, 0.07, 0.14, 0.2].map((d, i) => saw(hz(m + d), (i * 0.37) % 1)), hp = highpass(hz(m) * 0.8), lp = lowpass(0.7); return looped(norm(make(3, t => lp(hp(v.reduce((s, o) => s + o(), 0)), 9500) * Math.min(1, t * 200))), 1.3, 0.8); },
  pluck: m => { const a = saw(hz(m)), b = saw(hz(m + 0.09), 0.4), c = square(hz(m + 12), 0.4), lp = lowpass(1.6); return { x: norm(make(1.6, t => lp(a() + b() + c() * 0.35, 300 + hz(m) + 7500 * Math.exp(-t * 11)) * Math.exp(-t * 3.2) * Math.min(1, t * 900) * Math.min(1, (1.6 - t) * 20))) }; },
  lead: m => { const lp = lowpass(0.9); let p = 0, q = 0; const f = hz(m) / SR; return looped(norm(make(3, t => { const vib = 1 + 0.0055 * Math.sin(TAU * 5.4 * t) * Math.min(1, Math.max(0, t - 0.25) * 3); p = (p + f * vib) % 1; q = (q + f * vib * 1.004) % 1; return lp((p < 0.42 ? 1 : -1) + 0.7 * (2 * q - 1), 1200 + hz(m) * 3) * Math.min(1, t * 150); })), 1.45, 0.55); },
  'giong-dan': m => { // tiếng "a": dây thanh rung qua ba khoang cộng hưởng của miệng
    const f = hz(m) / SR, res = [[750, 9, 1], [1180, 11, 0.7], [2750, 14, 0.4]].map(([c, q, g]) => { let a = 0, b = 0; const k = 2 * Math.sin(Math.PI * c / SR); return (x: number) => { a += k * b; b += k * (x - a - b / q); return b / q * g; }; }), air = noise(9); let p = 0;
    return looped(norm(make(3, t => { const vib = 1 + 0.011 * Math.sin(TAU * 5.3 * t) * Math.min(1, Math.max(0, t - 0.3) * 2.5); p = (p + f * vib) % 1; const x = (p < 0.6 ? 3 * (p / 0.6) ** 2 - 2 * (p / 0.6) ** 3 : 0) - 0.3 - (p > 0.6 && p < 0.63 ? 0.8 : 0) + air() * 0.03; return (res.reduce((s, r) => s + r(x), 0) + x * 0.06) * Math.min(1, t / 0.035); })), 1.5, 0.5);
  },
  'chuong-fm': m => { const f = hz(m); return { x: norm(make(3, t => (Math.sin(TAU * f * t + 2.4 * Math.exp(-t * 5) * Math.sin(TAU * f * 3.5 * t)) * Math.exp(-t * 1.7) + 0.35 * Math.sin(TAU * f * 2 * t + Math.exp(-t * 9) * Math.sin(TAU * f * 7 * t)) * Math.exp(-t * 3)) * Math.min(1, t * 700) * Math.min(1, (3 - t) * 6))) }; },
};
const RANGE: Record<string, [number, number, number]> = { 'bass-808': [24, 52, 4], 'bass-sub': [24, 52, 4], 'bass-tong-hop': [24, 54, 5], pad: [40, 88, 6], supersaw: [40, 92, 6], pluck: [40, 96, 6], lead: [48, 96, 6], 'chuong-fm': [48, 100, 6], 'giong-dan': [44, 84, 3] };

/** Các nốt mốc của một nhạc cụ điện tử; nốt ở giữa thì sounds.ts kéo cao độ từ mốc gần nhất. */
export const synthZones = (id: string) => { const [a, b, step] = RANGE[id]; return Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step); };
export const synthTone = (id: string, m: number): Made => TONES[id](m);

/** Trống máy. kit: trong-808 (trap, R&B) hoặc trong-dance (house, pop). */
export function synthDrum(kit: string, lane: string): Float32Array | null {
  const tr = kit === 'trong-808', n = noise(lane.length * 31 + lane.charCodeAt(0)), end = (t: number, len: number) => Math.min(1, (len - t) * 60);
  const kick = (len: number, f0: number, f1: number, fall: number, decay: number, drive: number) => { let p = 0; return norm(make(len, t => { p += (f1 + (f0 - f1) * Math.exp(-t * fall)) / SR; return Math.tanh(drive * Math.sin(TAU * p) * Math.exp(-t * decay)) + (t < 0.004 ? n() * 0.35 : 0); }).map((v, i) => v * end(i / SR, len))); };
  const hat = (len: number, decay: number) => { const hp = highpass(7200), o = [2.0, 3.0, 4.16, 5.43, 6.79, 8.21].map(k => square(k * 215 * (tr ? 1 : 1.12))); return norm(make(len, t => hp(o.reduce((s, f) => s + f(), 0) * 0.35 + n() * (tr ? 0.7 : 1.1)) * Math.exp(-t * decay) * end(t, len)), 0.6); };
  switch (lane) {
    case 'kick': return tr ? kick(0.7, 180, 46, 42, 5.5, 1.5) : kick(0.45, 260, 52, 38, 8, 2.4);
    case 'snare': { const hp = highpass(tr ? 1100 : 700), f = tr ? 185 : 205; return norm(make(0.42, t => (hp(n()) * Math.exp(-t * (tr ? 17 : 14)) * 0.9 + Math.sin(TAU * f * t * (1 + 0.6 * Math.exp(-t * 60))) * Math.exp(-t * 26) * 0.9) * end(t, 0.42)), 0.8); }
    case 'clap': { const hp = highpass(900), lp = lowpass(0.9); return norm(make(0.4, t => { const e = [0, 0.011, 0.022].reduce((s, d) => s + (t >= d ? Math.exp(-(t - d) * 170) : 0), 0) * 0.8 + (t > 0.03 ? Math.exp(-(t - 0.03) * 15) * 0.8 : 0); return lp(hp(n()), 6500) * e * end(t, 0.4); }), 0.8); }
    case 'rim': return norm(make(0.12, t => (Math.sin(TAU * 1720 * t) + 0.7 * Math.sin(TAU * 480 * t) + n() * 0.15) * Math.exp(-t * 75) * end(t, 0.12)), 0.6);
    case 'hat': return hat(0.12, tr ? 58 : 48);
    case 'ohat': return hat(0.55, 8);
    case 'ride': return hat(1.1, 4.2);
    case 'crash': { const hp = highpass(3800); return norm(make(2.2, t => hp(n()) * Math.exp(-t * 2.1) * end(t, 2.2)), 0.6); }
    case 'tom1': return kick(0.5, 260, 165, 20, 9, 1.2); case 'tom2': return kick(0.55, 200, 120, 20, 8, 1.2); case 'tom3': return kick(0.6, 150, 85, 20, 7, 1.2);
    default: return null; // tiếng gõ khác lấy ở bộ gõ thật (bo-go)
  }
}

/** Làm cũ một tiếng trống thật cho hợp lo-fi: bớt sáng, ép nhẹ, giảm độ mịn. */
export function dusty(x: Float32Array): Float32Array {
  const lp = lowpass(0.8); let held = 0; return norm(x.map((v, i) => { if (i % 3 === 0) held = Math.round(v * 220) / 220; return Math.tanh(1.8 * lp(held, 5200)); }));
}
/** Tiếng xì và lách tách của đĩa than, lặp vòng 6 giây. */
export function vinylNoise(): Float32Array {
  const n = noise(5), lp = lowpass(0.7), hp = highpass(400); let pop = 0; const x = make(6, () => { if (n() > 0.99975) pop = n(); pop *= 0.86; return hp(lp(n() * 0.05 + pop, 5000)); });
  for (let i = 0; i < 4000; i++) x[x.length - 4000 + i] *= 1 - i / 4000; return x;
}
/** Tiếng ngân của phòng, hai kênh. */
export function roomIR(sr: number, sec = 2.4): [Float32Array, Float32Array] {
  return [3, 11].map(s => { const n = noise(s), x = new Float32Array(Math.round(sec * sr)); let lp = 0; for (let i = 0; i < x.length; i++) { const t = i / sr, k = 0.55 * Math.exp(-t * 1.3) + 0.06; lp += (n() - lp) * k; x[i] = t < 0.012 ? 0 : lp * Math.exp(-t * 6.9 / sec); } return x; }) as [Float32Array, Float32Array];
}
