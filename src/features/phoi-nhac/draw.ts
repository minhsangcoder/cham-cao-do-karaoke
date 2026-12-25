// Vẽ canvas của mục Phối nhạc: hình thu nhỏ của mỗi nhạc cụ và bảng nốt (lưới trống hoặc cuộn nốt). Hàm vẽ thuần: nhận canvas và dữ liệu.
import { fitCanvas } from '../../lib/canvas';
import { chordSpans } from './arrange.ts';
import { chordName, mod, namesIn, tones } from './chords.ts';
import { BASE } from './file-rieng/clip.ts';
import { LANE_NAME, LANES, partSteps, type Note, type Part, type Song, type Track } from './song.ts';

const ACC = '#ff6b4a', TXT = '#b3b3b3';
export const noteLabel = (m: number, s: Pick<Song, 'key' | 'minor'>) => namesIn(s.key, s.minor)[mod(m)] + (Math.floor(m / 12) - 1);

/** head: bước đang phát, -1 là không phát. */
export function drawMini(cv: HTMLCanvasElement, s: Song, p: Part, t: Track, notes: Note[], head: number) {
  const { g, W, H } = fitCanvas(cv), n = partSteps(s, p), k = W / n; let lo = 200, hi = 0; for (const x of notes) { lo = Math.min(lo, x[2]); hi = Math.max(hi, x[2]); }
  g.fillStyle = '#2c2c2c'; for (let b = 1; b < p.bars; b++) g.fillRect(b * s.spb * k, 0, 1, H);
  const rows = Math.max(t.kind === 'drum' ? 6 : 12, hi - lo + 1), h = (H - 6) / rows, off = (rows - (hi - lo + 1)) / 2;
  for (const x of notes) { g.fillStyle = head >= x[0] && head < x[0] + Math.max(1, x[1]) ? '#fff' : ACC; g.globalAlpha = 0.45 + 0.55 * x[3]; const row = t.kind === 'drum' ? x[2] - lo : hi - x[2]; g.fillRect(x[0] * k, 3 + (row + off) * h, Math.max(1.5, x[1] * k - 1), Math.max(2, h - 0.5)); }
  g.globalAlpha = 1; if (head >= 0) { g.fillStyle = '#fff'; g.fillRect(head * k, 0, 1.5, H); }
}

export const GUT = 78, TOP = 22; // cột tên bên trái và hàng số ô nhịp phía trên
/** Bố cục bảng nốt: rows là các hàng từ trên xuống (số tiếng trống hoặc cao độ), rowH và cell là cỡ một ô. base: hàng phát nguyên độ cao của file riêng. */
export interface Board { rows: number[]; rowH: number; cell: number; drum: boolean; base?: number }
/** Khoảng cao độ hiện trên bảng: ôm các nốt đang có, chừa thêm vài hàng để viết. */
export function rangeOf(t: Track, notes: Note[]): [number, number] {
  if (t.clip) return [BASE - 7, BASE + 7]; const mid = t.kind === 'bass' ? 38 : 66, ms = notes.map(n => n[2]); return [Math.max(21, Math.min(mid - 5, ...ms) - 4), Math.min(108, Math.max(mid + 7, ...ms) + 4)];
}
export function boardOf(t: Track, notes: Note[], extra: number[], cell: number, [a, z]: [number, number]): Board {
  if (t.kind === 'drum') { const base = [0, 1, 3, 4, 5], use = new Set([...base, ...extra, ...notes.map(n => n[2])]); return { rows: [...use].sort((a, b) => a - b), rowH: 30, cell, drum: true }; }
  const ms = notes.map(n => n[2]), lo = Math.min(a, ...ms), hi = Math.max(z, ...ms);
  return { rows: Array.from({ length: hi - lo + 1 }, (_, i) => hi - i), rowH: 16, cell, drum: false, ...(t.clip ? { base: BASE } : {}) };
}
export const boardHeight = (b: Board) => TOP + b.rows.length * b.rowH;

export function drawBoard(cv: HTMLCanvasElement, s: Song, p: Part, b: Board, notes: Note[], sel: Note | null, scroll: number, head: number, want: Note[] = []) {
  const { g, W, H } = fitCanvas(cv), X = (t: number) => GUT + t * b.cell - scroll, n = partSteps(s, p), beat = s.spb / 4, y = (i: number) => TOP + i * b.rowH, spans = chordSpans(s, p), scale = s.minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11];
  g.textBaseline = 'middle'; g.font = '600 11px "Be Vietnam Pro", sans-serif';
  b.rows.forEach((r, i) => { g.fillStyle = b.drum ? (i % 2 ? '#232323' : '#1f1f1f') : scale.includes(mod(r - s.key)) ? '#262626' : '#1b1b1b'; g.fillRect(GUT, y(i), W, b.rowH - 1); });
  if (!b.drum) for (const [a, e, c] of spans) { const pcs = tones(c, s.key); b.rows.forEach((r, i) => { if (pcs.includes(mod(r))) { g.fillStyle = 'rgba(255,107,74,0.13)'; g.fillRect(X(a), y(i), (e - a) * b.cell, b.rowH - 1); } }); }
  for (let t = Math.max(0, Math.floor(scroll / b.cell)); t <= n && X(t) < W; t++) { g.fillStyle = t % s.spb === 0 ? '#6a6a6a' : t % beat === 0 ? '#444' : '#2e2e2e'; g.fillRect(X(t), t % s.spb === 0 ? 0 : TOP, 1, H); }
  for (const x of notes) {
    const i = b.rows.indexOf(x[2]), px = X(x[0]), w = Math.max(5, (b.drum ? Math.min(1, x[1]) : x[1]) * b.cell - 2); if (i < 0 || px > W || px + w < GUT) continue;
    const on = head >= x[0] && head < x[0] + Math.max(0.8, x[1]); g.fillStyle = on ? '#fff' : ACC; g.globalAlpha = on ? 1 : 0.35 + 0.65 * x[3]; g.beginPath(); g.roundRect(px + 1, y(i) + (b.drum ? 4 : 1), w, b.rowH - (b.drum ? 9 : 3), 4); g.fill(); g.globalAlpha = 1;
    if (sel && sel[0] === x[0] && sel[2] === x[2]) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); }
  }
  g.strokeStyle = '#fff'; g.lineWidth = 2; g.setLineDash([4, 3]); // want: chỗ cần đặt nốt khi làm theo hướng dẫn, vẽ khung nét đứt
  for (const x of want) { const i = b.rows.indexOf(x[2]), px = X(x[0]), w = Math.max(5, (b.drum ? 1 : x[1]) * b.cell - 4); if (i < 0 || px > W || px + w < GUT) continue; g.beginPath(); g.roundRect(px + 2, y(i) + (b.drum ? 4 : 1), w, b.rowH - (b.drum ? 9 : 3), 4); g.stroke(); }
  g.setLineDash([]);
  if (head >= 0 && X(head) > GUT) { g.fillStyle = '#fff'; g.fillRect(X(head), 0, 2, H); }
  g.fillStyle = '#181818'; g.fillRect(0, 0, W, TOP - 1); g.fillStyle = TXT; // hàng trên: số ô nhịp và hợp âm
  for (let q = 0; q < p.bars; q++) if (X(q * s.spb) > GUT - 30) g.fillText(String(q + 1), X(q * s.spb) + 5, TOP / 2);
  g.fillStyle = ACC; for (const [a, , c] of spans) if (X(a) > GUT - 40) g.fillText(chordName(c, s.key, s.minor), X(a) + 24, TOP / 2);
  g.fillStyle = '#181818'; g.fillRect(0, 0, GUT, H); g.font = `600 ${b.drum ? 11 : 10}px "Be Vietnam Pro", sans-serif`;
  b.rows.forEach((r, i) => { g.fillStyle = (b.base != null ? r === b.base : !b.drum && mod(r - s.key) === 0) ? ACC : TXT; if (r === b.base) g.fillText('Gốc', 6, y(i) + b.rowH / 2); else if (b.drum || scale.includes(mod(r - s.key))) g.fillText(b.drum ? LANE_NAME[LANES[r]] : noteLabel(r, s), 6, y(i) + b.rowH / 2, GUT - 10); });
}
