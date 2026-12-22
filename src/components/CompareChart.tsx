// Biểu đồ so với ca sĩ (So với ca sĩ, Song ca): thanh nốt của ca sĩ, đường giọng ca sĩ (xám) và đường giọng bạn (xanh).
import { useRef } from 'react';
import { noteName } from '../lib/audio';
import { fitCanvas, useResizeDraw } from '../lib/canvas';
import { fmt } from '../lib/time';
import Legend from './Legend';
import type { CompareResult } from '../lib/compare';
import { HOP } from '../lib/compare';

/** Chú thích màu của biểu đồ. */
export const CompareLegend = () => <Legend items={[['you', 'Hát đúng'], ['bad', 'Lệch'], ['off', 'Không hát'], ['lineAlt', 'Giọng bạn'], ['lineOff', 'Giọng ca sĩ']]} />;

interface Props { res: CompareResult; singer: Float32Array; user: Float32Array; off: number }

function draw(cv: HTMLCanvasElement, { res, singer, user, off }: Props) {
  const { g, W, H } = fitCanvas(cv);
  if (!res.notes.length) return;
  const ms = res.notes.map(n => n.midi);
  const lo = Math.floor(Math.min(...ms)) - 2, hi = Math.ceil(Math.max(...ms)) + 2;
  const T0 = res.notes[0].t0 - 1, T1 = res.notes[res.notes.length - 1].t1 + 1;
  const L = 44, R = 10, T = 10, B = 24;
  const X = (t: number) => L + (t - T0) / (T1 - T0) * (W - L - R), Y = (m: number) => T + (hi - m) / (hi - lo) * (H - T - B);
  g.font = '12px "Be Vietnam Pro", sans-serif'; g.textBaseline = 'middle';
  for (let m = lo; m <= hi; m++) {
    g.strokeStyle = m % 12 === 0 ? '#5a5a5a' : '#2a2a2a'; g.beginPath(); g.moveTo(L, Y(m)); g.lineTo(W - R, Y(m)); g.stroke();
    if (hi - lo < 18 || m % 2 === 0) { g.fillStyle = '#b3b3b3'; g.fillText(noteName(m), 4, Y(m)); }
  }
  g.textBaseline = 'alphabetic';
  const step = T1 - T0 > 120 ? 30 : T1 - T0 > 50 ? 10 : 5;
  for (let t = Math.ceil(T0 / step) * step; t <= T1; t += step) g.fillText(fmt(t + off).replace(/\.\d$/, ''), X(t) - 14, H - 6);
  // nốt của ca sĩ
  for (const n of res.notes) {
    g.fillStyle = n.cents == null ? '#3a3a3a' : n.hit ? 'rgba(255,107,74,.85)' : 'rgba(233,20,41,.8)';
    g.fillRect(X(n.t0), Y(n.midi) - 4, Math.max(2, X(n.t1) - X(n.t0)), 8);
  }
  // đường ca sĩ (xám) và đường bạn (xanh), đường bạn đã dời về cùng thời gian và cùng tông
  const line = (arr: Float32Array, shiftT: number, shiftM: number, color: string, fold = false) => {
    g.strokeStyle = color; g.lineWidth = 1.6; g.beginPath(); let pen = false;
    for (let i = 0; i < arr.length; i++) {
      const t = i * HOP + shiftT; if (t < T0 || t > T1) { pen = false; continue; }
      let v = arr[i]; if (isNaN(v)) { pen = false; continue; }
      v -= shiftM;
      if (fold) { const sv = singer[Math.round(t / HOP)]; if (!isNaN(sv)) v = sv + (v - sv) - 12 * Math.round((v - sv) / 12); }
      if (v < lo - 1 || v > hi + 1) { pen = false; continue; }
      if (pen) g.lineTo(X(t), Y(v)); else g.moveTo(X(t), Y(v)); pen = true;
    }
    g.stroke();
  };
  line(singer, 0, 0, 'rgba(255,255,255,.35)');
  line(user, res.lag, res.shift + 12 * res.octave, '#4cc9f0', true);
}

export default function CompareChart(p: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useResizeDraw(ref, cv => draw(cv, p), [p.res, p.singer, p.user, p.off]);
  return <canvas ref={ref} className="chart" aria-label="Nốt của ca sĩ và đường cao độ của bạn" />;
}
