// Biểu đồ đường cao độ giọng hát theo thời gian, vạch ngang là các nốt.
import { useRef } from 'react';
import type { Analysis } from '../../lib/pitchCore.js';
import { NAMES } from '../../lib/audio';
import { fitCanvas, useResizeDraw } from '../../lib/canvas';
import { fmt } from '../../lib/time';

function draw(cv: HTMLCanvasElement, r: Analysis) {
  const { g, W, H } = fitCanvas(cv);
  const pts = r.curve.map((m, i) => [i * r.curveHop, m] as const).filter((p): p is readonly [number, number] => p[1] != null);
  if (!pts.length) return;
  const ms = pts.map(p => p[1]).sort((a, b) => a - b);
  const lo = Math.floor(ms[Math.floor(ms.length * 0.02)]) - 1, hi = Math.ceil(ms[Math.floor(ms.length * 0.98)]) + 1;
  const L = 44, R = 10, T = 12, B = 26, T0 = Math.max(0, r.tFirst - 1), T1 = r.duration;
  const X = (t: number) => L + (t - T0) / (T1 - T0) * (W - L - R), Y = (m: number) => T + (hi - m) / (hi - lo) * (H - T - B);
  g.font = '12px "Be Vietnam Pro", sans-serif'; g.textBaseline = 'middle';
  for (let m = lo; m <= hi; m++) {
    g.strokeStyle = m % 12 === 0 ? '#5a5a5a' : '#2e2e2e'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(L, Y(m)); g.lineTo(W - R, Y(m)); g.stroke();
    if (hi - lo < 16 || m % 2 === 0) { g.fillStyle = '#b3b3b3'; g.fillText(NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1), 4, Y(m)); }
  }
  g.textBaseline = 'alphabetic'; g.fillStyle = '#b3b3b3';
  const step = T1 - T0 > 120 ? 30 : T1 - T0 > 50 ? 10 : 5;
  for (let t = Math.ceil(T0 / step) * step; t <= T1; t += step) g.fillText(fmt(t + (r.mixed ? 0 : r.offset)).replace(/\.\d$/, ''), X(t) - 14, H - 6);
  g.strokeStyle = '#ff6b4a'; g.lineWidth = 2; g.beginPath();
  let prev: readonly [number, number] | null = null;
  for (const p of pts) {
    if (p[0] < T0) continue;
    if (prev && p[0] - prev[0] < 0.2 && Math.abs(p[1] - prev[1]) < 2) g.lineTo(X(p[0]), Y(p[1])); else g.moveTo(X(p[0]), Y(p[1]));
    prev = p;
  }
  g.stroke();
}

export default function PitchChart({ r }: { r: Analysis }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useResizeDraw(ref, cv => draw(cv, r), [r]);
  return <canvas ref={ref} className="chart" aria-label="Đường cao độ giọng hát theo thời gian" />;
}
