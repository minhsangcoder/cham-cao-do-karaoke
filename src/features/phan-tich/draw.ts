// Vẽ cuộn giai điệu (piano roll): mỗi nốt là một thanh, cửa sổ khoảng 12 giây chạy theo vạch đang phát.
import { noteName, solName } from '../../lib/audio';
import { fitCanvas } from '../../lib/canvas';
import { fmt } from '../../lib/time';
import type { MNote } from './melody';

export interface RollData { notes: MNote[]; low: number; high: number; t: number; off: number; span?: number }

/** Vẽ các nốt quanh giây `t` (tính theo đoạn đã phân tích). `off` là giây bắt đầu của đoạn trong bài, chỉ để ghi nhãn. */
export function drawRoll(cv: HTMLCanvasElement, { notes, low, high, t, off, span = 12 }: RollData) {
  const { g, W, H } = fitCanvas(cv);
  const lo = low - 2, hi = high + 2, L = 52, R = 8, T = 8, B = 22;
  const T0 = Math.max(0, t - span * 0.3), T1 = T0 + span;
  const X = (s: number) => L + (s - T0) / span * (W - L - R), rowH = (H - T - B) / (hi - lo + 1);
  const Y = (m: number) => T + (hi - m) * rowH;
  g.font = '11px "Be Vietnam Pro", sans-serif'; g.textBaseline = 'middle';
  for (let m = lo; m <= hi; m++) {
    const black = [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);
    g.fillStyle = black ? '#1c1c1c' : '#242424'; g.fillRect(L, Y(m), W - L - R, rowH);
    if (rowH >= 9 || m % 12 === 0) { g.fillStyle = m % 12 === 0 ? '#e0e0e0' : '#9a9a9a'; g.fillText(`${solName(m)} ${noteName(m)}`, 4, Y(m) + rowH / 2); }
  }
  // vạch giây
  g.fillStyle = '#9a9a9a'; g.textBaseline = 'alphabetic';
  for (let s = Math.ceil(T0 / 2) * 2; s <= T1; s += 2) {
    g.fillStyle = '#333'; g.fillRect(X(s), T, 1, H - T - B);
    g.fillStyle = '#9a9a9a'; g.fillText(fmt(s + off).replace(/\.\d$/, ''), X(s) - 12, H - 6);
  }
  for (const n of notes) {
    if (n.t1 < T0 || n.t0 > T1) continue;
    const now = n.t0 <= t && t < n.t1;
    g.fillStyle = now ? '#ffd166' : n.t1 < t ? 'rgba(255,107,74,.55)' : 'rgba(255,107,74,.95)';
    const x0 = Math.max(L, X(n.t0)), x1 = Math.min(W - R, X(n.t1));
    g.fillRect(x0, Y(n.midi) + 1, Math.max(2, x1 - x0), Math.max(3, rowH - 2));
  }
  g.fillStyle = '#4cc9f0'; g.fillRect(X(t), T, 2, H - T - B);
}

/** Nốt đang vang ở giây `t`, hoặc null. */
export function noteAt(notes: MNote[], t: number) {
  for (const n of notes) { if (n.t0 > t) break; if (t < n.t1) return n; }
  return null;
}
