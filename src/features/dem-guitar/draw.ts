// Vẽ dải nhát quạt chạy qua vạch trắng: mũi tên lên xuống đổi màu theo kết quả, bên dưới là vạch chỗ bạn quạt thật.
import { fitCanvas } from '../../lib/canvas';
import type { Job } from './job';
import type { Mark } from './match';

const COLOR: Record<Mark, string> = { ok: '#ff6b4a', early: '#539df5', late: '#e91429', miss: '#3d3d3d' };
const FONT = '"Be Vietnam Pro", sans-serif';

/** now: giây đang chạy (null: xem trước). marks: kết quả từng nhát, undefined là chưa tới. got: giây các nhát nghe được. off: xem lại từ giây nào. */
export function drawLane(cv: HTMLCanvasElement, job: Job, now: number | null, marks: (Mark | undefined)[] = [], got: number[] = [], off = 0) {
  const { g, W, H } = fitCanvas(cv), span = W < 560 ? 3.6 : 6, past = now == null ? 0.3 : span * 0.28, T0 = (now ?? off) - past, X = (t: number) => (t - T0) / span * W;
  const y = H * 0.56, R = Math.min(19, W / 26), seen = (t: number, pad = 0.4) => t > T0 - pad && t < T0 + span + pad;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const b of [...job.count.map(t => ({ t, strong: false })), ...job.beats]) if (seen(b.t)) { g.fillStyle = b.strong ? '#6a6a6a' : '#333'; g.fillRect(X(b.t) - (b.strong ? 1 : 0.5), 34, b.strong ? 2 : 1, H - 44); }
  job.count.forEach((t, i) => { if (seen(t)) { g.fillStyle = now != null && now >= t ? '#fff' : '#777'; g.font = `800 26px ${FONT}`; g.fillText(String(i + 1), X(t), y); } });
  g.textAlign = 'left';
  for (const p of job.parts) if (p.t1 > T0 && p.t0 < T0 + span) {
    const on = now != null && now >= p.t0 && now < p.t1, x = Math.max(X(p.t0) + 4, 6); if (X(p.t1) - x < 24) continue;
    g.fillStyle = on ? '#fff' : '#b3b3b3'; g.font = `800 ${on ? 22 : 18}px ${FONT}`; g.fillText(p.name, x, 18);
  }
  g.textAlign = 'center'; g.lineCap = 'round'; g.lineJoin = 'round';
  job.strokes.forEach((s, i) => {
    if (!seen(s.t)) return; const x = X(s.t), m = marks[i], r = s.up ? R * 0.82 : R;
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = m ? COLOR[m] : '#cfcfcf'; g.fill();
    g.strokeStyle = m === 'miss' ? '#8a8a8a' : '#1a0a06'; g.lineWidth = 2.6; const d = s.up ? -1 : 1, a = r * 0.5; g.beginPath(); g.moveTo(x, y - a * d); g.lineTo(x, y + a * d); g.moveTo(x - a * 0.7, y + a * 0.3 * d); g.lineTo(x, y + a * d); g.lineTo(x + a * 0.7, y + a * 0.3 * d); g.stroke();
  });
  g.fillStyle = '#7dd3fc'; for (const t of got) if (seen(t)) g.fillRect(X(t) - 1.5, y + R + 10, 3, 14);
  if (now != null) { g.fillStyle = '#fff'; g.fillRect(X(now) - 1, 34, 2, H - 40); }
}
