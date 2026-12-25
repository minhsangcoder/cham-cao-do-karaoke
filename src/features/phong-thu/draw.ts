// Vẽ hai hình của Phòng thu: hình sóng cả bài (giọng ở trên, nhạc ở dưới) và bảng nốt để đóng tune. Nền tối cố định như các biểu đồ khác.
import { isBlack, noteName } from '../../lib/audio';
import { fitCanvas } from '../../lib/canvas';
import { HOP } from './dsp/pitch.ts';
import type { VNote } from './dsp/segment.ts';

const C = { voice: '#ff6b4a', beat: '#8c8c8c', old: '#9a9a9a', pin: '#539df5', text: '#b3b3b3', line: '#2c2c2c', white: '#ffffff' };

export interface Lanes { voice: Float32Array; beat: Float32Array | null; at: number; dur: number; beatDur: number; begin: number; end: number; t: number; drag: boolean }
export function drawLanes(cv: HTMLCanvasElement, d: Lanes) {
  const { g, W, H } = fitCanvas(cv), total = Math.max(0.1, d.end - d.begin), X = (t: number) => (t - d.begin) / total * W, h = d.beat ? H / 2 : H;
  const wave = (w: Float32Array, x0: number, x1: number, y: number, hh: number, now: number, color: string) => {
    for (let x = Math.max(0, Math.floor(x0 / 3) * 3); x < Math.min(W, x1); x += 3) {
      if (x < x0) continue; const a = Math.floor((x - x0) / (x1 - x0) * w.length), b = Math.max(a + 1, Math.floor((x + 3 - x0) / (x1 - x0) * w.length)); let p = 0; for (let i = a; i < b && i < w.length; i++) if (w[i] > p) p = w[i];
      const k = Math.max(1, p * hh * 0.42); g.globalAlpha = x <= now ? 1 : 0.42; g.fillStyle = color; g.fillRect(x, y + hh / 2 - k, 2, k * 2);
    }
    g.globalAlpha = 1;
  };
  const now = X(d.t), a = X(d.at), b = Math.max(a + 6, X(d.at + d.dur));
  if (d.beat) { g.fillStyle = C.voice; g.globalAlpha = d.drag ? 0.28 : 0.14; g.beginPath(); g.roundRect(a, 3, b - a, h - 6, 6); g.fill(); g.globalAlpha = 1; wave(d.beat, X(0), X(d.beatDur), h, h, now, C.beat); }
  wave(d.voice, a, b, 0, h, now, C.voice);
  g.fillStyle = C.white; g.fillRect(Math.min(W - 2, Math.max(0, now - 1)), 0, 2, H);
}

export interface Roll { midi: Float32Array; line: Float32Array | null; notes: VNote[]; targets: (number | null)[]; pins: Record<number, number | 'giu'>; scale: number[]; tuning: number; from: number; pps: number; t: number; sel: number | null }
export const GUTTER = 38;
/** Khoảng cao độ hiện trên bảng: vừa đủ các nốt trong bài. */
export function rangeOf(notes: VNote[], targets: (number | null)[]): [number, number] {
  let lo = 127, hi = 0; notes.forEach((n, i) => { if (n.weight < 0.04) return; const t = targets[i] ?? n.center; lo = Math.min(lo, t, n.center); hi = Math.max(hi, t, n.center); });
  lo = Math.floor(lo) - 1; hi = Math.ceil(hi) + 1; const add = Math.max(0, 14 - (hi - lo)) / 2; return [lo - Math.floor(add), hi + Math.ceil(add)];
}
export const rowY = (m: number, [lo, hi]: [number, number], H: number) => (hi + 0.5 - m) / (hi - lo + 1) * H;

export function drawRoll(cv: HTMLCanvasElement, d: Roll) {
  const { g, W, H } = fitCanvas(cv), R = rangeOf(d.notes, d.targets), X = (t: number) => GUTTER + (t - d.from) * d.pps, Y = (m: number) => rowY(m - d.tuning, R, H), row = H / (R[1] - R[0] + 1), f0 = Math.max(0, Math.floor(d.from / HOP)), f1 = Math.min(d.midi.length, Math.ceil((d.from + (W - GUTTER) / d.pps) / HOP));
  for (let m = R[0]; m <= R[1]; m++) { const y = rowY(m, R, H); if (isBlack(m)) { g.fillStyle = '#1a1a1a'; g.fillRect(0, y - row / 2, W, row); } g.fillStyle = C.line; g.fillRect(0, y + row / 2, W, 1); }
  g.save(); g.beginPath(); g.rect(GUTTER, 0, W - GUTTER, H); g.clip();
  d.notes.forEach((n, i) => {
    if (n.b < f0 || n.a > f1) return; const t = d.targets[i], x = X(n.a * HOP), w = Math.max(3, (n.b - n.a) * HOP * d.pps - 1.5), y = Y(t ?? n.center), h = Math.max(7, Math.min(20, row * 0.86));
    g.beginPath(); g.roundRect(x, y - h / 2, w, h, Math.min(5, w / 2)); g.globalAlpha = i === d.sel ? 0.75 : 0.36; g.fillStyle = d.pins[i] != null ? C.pin : C.voice; if (t != null) g.fill(); g.globalAlpha = 1;
    if (t == null || i === d.sel) { g.strokeStyle = i === d.sel ? C.white : C.pin; g.lineWidth = 1.5; g.stroke(); }
  });
  const curve = (v: Float32Array, color: string, w: number) => { g.strokeStyle = color; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); let pen = false; for (let f = f0; f < f1; f++) { if (isNaN(v[f])) { pen = false; continue; } const x = X((f + 0.5) * HOP), y = Y(v[f]); if (pen) g.lineTo(x, y); else g.moveTo(x, y); pen = true; } g.stroke(); };
  curve(d.midi, C.old, 1.2); if (d.line) curve(d.line, C.white, 2);
  g.fillStyle = C.voice; g.fillRect(X(d.t) - 1, 0, 2, H); g.restore();
  g.fillStyle = '#1f1f1f'; g.fillRect(0, 0, GUTTER - 4, H); g.font = '600 11px "Be Vietnam Pro", sans-serif'; g.textBaseline = 'middle';
  for (let m = R[0]; m <= R[1]; m++) if (d.scale.includes(((m % 12) + 12) % 12) && (row > 11 || m % 2 === 0)) { g.fillStyle = C.text; g.fillText(noteName(m), 6, rowY(m, R, H)); }
}
