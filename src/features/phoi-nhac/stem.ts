// Trộn mọi nốt của một nhạc cụ thành một dải âm thanh bằng phép tính thẳng trên mảng. Dùng khi xuất file: nhanh hơn hẳn việc tạo hàng nghìn nút Web Audio.
// Cách tính (độ mạnh, nhả nốt, trượt, lặp để ngân) phải giống Mixer.play thì file xuất ra mới giống lúc nghe.
import { instOf } from '../../content/phoi-nhac/nhac-cu.ts';
import { notesOf } from './arrange.ts';
import { loopOf, sampleHit } from './file-rieng/bank.ts';
import { pieces } from './file-rieng/clip.ts';
import { LANES, partSteps, songParts, stepSec, swung, type Song, type Track } from './song.ts';
import { findDrum, findHit, type Hit } from './sounds.ts';

/** Một nốt đã tính ra giây. stop: giờ bị tắt ngang (chập mở gặp chập đóng). */
export interface Cue { at: number; dur: number; hit: Hit; loud: number; rate: number; slide: number; pan: number; lane: string; stop: number }
export const loudness = (v: number) => v ** 1.5;
/** Tiếng nào của bộ trống nằm lệch bên nào, như dàn trống thật nhìn từ chỗ khán giả. */
export const SIDE: Record<string, number> = { hat: 0.22, ohat: 0.22, ride: -0.35, crash: -0.25, tom1: 0.25, tom3: -0.3, tamb: 0.4, shaker: -0.4, conga1: 0.3, conga2: 0.45, bongo1: -0.3, bongo2: -0.45, cowbell: -0.2, clave: 0.35 };

export function cues(s: Song, t: Track): Cue[] {
  const r = stepSec(s), out: Cue[] = [], drum = t.kind === 'drum'; let base = 0;
  for (const p of songParts(s)) {
    for (const n of notesOf(s, p, t)) {
      const hit = t.clip ? sampleHit(t.clip) : drum ? findDrum(t.inst, n[2]) : findHit(t.inst, n[2]); if (!hit) continue; const lane = drum ? LANES[n[2]] : '', rate = drum ? 1 : 2 ** ((n[2] - (hit.k as number)) / 12);
      out.push({ at: (base + swung(n[0], s)) * r, dur: t.clip?.full ? hit.len / rate : n[1] * r, hit, loud: loudness(n[3]), rate, slide: n[4] ?? 0, pan: SIDE[lane] ?? 0, lane, stop: Infinity });
    }
    base += partSteps(s, p);
  }
  out.sort((a, b) => a.at - b.at); let open: Cue | null = null;
  for (const c of out) if (c.lane === 'hat' || c.lane === 'ohat') { if (open) open.stop = c.at; open = c.lane === 'ohat' ? c : null; }
  return out;
}

/** Trộn đoạn [from, from + n / sr) giây. Trống ra hai kênh (có trái phải), nhạc cụ khác một kênh. */
export function mixStem(list: Cue[], t: Track, from: number, n: number, sr: number): Float32Array[] {
  const drum = t.kind === 'drum', L = new Float32Array(n), R = drum ? new Float32Array(n) : L, rel = instOf(t.inst).rel;
  for (const c of list) {
    const life = drum ? c.hit.len : c.hit.loop ? c.dur + rel * 5 : Math.min(c.hit.len / c.rate + 0.01, c.dur + rel * 5); if (c.at + life <= from || c.at >= from + n / sr) continue;
    const x = c.hit.buf.getChannelData(0), fs = c.hit.buf.sampleRate, i0 = Math.round((c.at - from) * sr), end = Math.min(n, i0 + Math.floor(life * sr)), last = (c.hit.at + c.hit.len) * fs - 2, [la, lb] = (c.hit.loop ?? [0, 0]).map(v => v * fs), step = fs / sr;
    const ang = (c.pan + 1) * Math.PI / 4, gl = drum ? Math.cos(ang) * Math.SQRT2 : 1, gr = Math.sin(ang) * Math.SQRT2, off = drum ? 1e12 : i0 + c.dur * sr, fall = Math.exp(-1 / (rel * sr)), cut = (c.stop - from) * sr, choke = Math.exp(-1 / (0.012 * sr));
    const sa = i0 + c.dur * 0.35 * sr, sn = Math.min(0.16, c.dur * 0.4) * sr, up = c.slide ? 2 ** (c.slide / 12 / sn) : 1; let pos = c.hit.at * fs, rate = c.rate * step, g = c.loud;
    for (let i = i0; i < end; i++) {
      if (c.slide && i >= sa && i < sa + sn) rate *= up; if (i > off) g *= fall; if (i > cut) g *= choke;
      if (c.hit.loop) { if (pos >= lb) pos -= lb - la; } else if (pos >= last) break;
      if (i >= 0) { const k = pos | 0, w = pos - k, a = x[k - 1] ?? 0, b = x[k], d = x[k + 1], e = x[k + 2] ?? 0, v = g * (b + 0.5 * w * (d - a + w * (2 * a - 5 * b + 4 * d - e + w * (3 * (b - d) + e - a)))); L[i] += v * gl; if (drum) R[i] += v * gr; }
      pos += rate;
    }
  }
  return drum ? [L, R] : [L];
}

/** Dải hai kênh của một file lặp trong đoạn [from, from + n / sr) giây. Cách nối phải giống Mixer.loop. */
export function loopStem(s: Song, t: Track, from: number, n: number, sr: number): Float32Array[] {
  const out = [new Float32Array(n), new Float32Array(n)], buf = loopOf(s, t); if (!buf) return out; const r = stepSec(s), seam = Math.round(0.004 * sr);
  for (const p of pieces(s, t, 'bai', 0)) {
    const a = Math.round((p.t * r - from) * sr), skip = Math.round(p.skip * r * sr), len = Math.min(Math.round(p.d * r * sr), buf.length - skip), end = len + (p.more ? seam : 0); if (a + end <= 0 || a >= n) continue;
    out.forEach((o, c) => { const x = buf.getChannelData(Math.min(c, buf.numberOfChannels - 1)); for (let i = Math.max(0, -a); i < end && a + i < n; i++) o[a + i] += (x[skip + i] ?? 0) * (skip && i < seam ? i / seam : 1) * (i >= len ? 1 - (i - len) / seam : 1); });
  }
  return out;
}
