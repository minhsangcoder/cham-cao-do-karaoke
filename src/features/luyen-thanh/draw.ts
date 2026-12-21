// Vẽ khung luyện thanh: thanh nốt chạy qua vạch trắng và đường cao độ giọng người hát.
import { solName } from '../../lib/audio';
import { fitCanvas } from '../../lib/canvas';
import type { Frame, NoteScore, Plan } from './score';

export const SOLFA = (m: number) => solName(m).replace('#', '♯');

/**
 * now < 0: chưa chạy (xem trước đầu bài). full: vẽ cả bài (sau khi xong).
 * anyOct: dời đường giọng về cùng quãng tám với nốt cần hát.
 */
export function drawVocal(cv: HTMLCanvasElement, plan: Plan, now = -1, frames: Frame[] = [], scores: NoteScore[] = [], full = false, anyOct = true) {
  const { g, W, H } = fitCanvas(cv);
  const ms = plan.notes.map(n => n.midi), lo2 = Math.min(...ms) - 2, hi2 = Math.max(...ms) + 2;
  const past = 2.5, ahead = W < 600 ? 4 : 6, playX = W * (past / (past + ahead));
  const T0 = now < 0 ? 0 : now - past, T1 = full ? plan.end : now < 0 ? Math.min(plan.end, past + ahead) : now + ahead;
  const X = (t: number) => (t - T0) / (T1 - T0) * W, Y = (m: number) => 8 + (hi2 - m) / (hi2 - lo2) * (H - 16);
  const rowH = Math.max(10, (H - 16) / (hi2 - lo2) * 0.8);
  for (let m = Math.ceil(lo2); m <= hi2; m++) { g.fillStyle = m % 12 === 0 ? '#3a3a3a' : '#262626'; g.fillRect(0, Y(m), W, 1); }
  g.font = '600 12px "Be Vietnam Pro", sans-serif'; g.textBaseline = 'middle';
  plan.notes.forEach((n, i) => {
    if (n.t1 < T0 || n.t0 > T1) return;
    const x = X(n.t0), w = Math.max(4, X(n.t1) - x - 3), y = Y(n.midi) - rowH / 2, sc = scores[i];
    const active = now >= n.t0 && now < n.t1;
    g.fillStyle = n.cue ? '#3d3d3d' : sc ? (sc.hit ? '#ff6b4a' : '#7a2e36') : (active ? '#ffffff' : '#535353');
    g.beginPath(); g.roundRect(x, y, w, rowH, Math.min(6, rowH / 2)); g.fill();
    if (w > 26) { g.fillStyle = sc?.hit || active ? '#1a0a06' : '#e6e6e6'; g.font = '600 11px "Be Vietnam Pro", sans-serif'; g.fillText(n.cue ? 'mồi' : SOLFA(n.midi), x + 6, Y(n.midi)); }
    if (n.lyric && !full) { g.fillStyle = active ? '#ffffff' : '#b3b3b3'; g.font = '700 14px "Be Vietnam Pro", sans-serif'; g.fillText(n.lyric, x + 2, y + rowH + 11); }
  });
  if (now < 0) return;
  g.strokeStyle = '#7dd3fc'; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath();
  let prev: Frame | null = null;
  for (const f of frames) {
    if (f.t < T0 || f.m == null) { prev = null; continue; }
    let m = f.m;
    const target = plan.notes.find(n => f.t >= n.t0 && f.t < n.t1);
    if (anyOct && target) m -= 12 * Math.round((m - target.midi) / 12);
    if (prev) g.lineTo(X(f.t), Y(m)); else g.moveTo(X(f.t), Y(m));
    prev = f;
  }
  g.stroke();
  g.fillStyle = '#ffffff'; g.fillRect(playX - 1, 0, 2, H);
}
