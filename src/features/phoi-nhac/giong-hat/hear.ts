// Nghe bản hát một lượt: chép ra các nốt, độ to, và chỗ bật từng tiếng. Phần đoán nhịp, tông, hợp âm phía sau chỉ dùng kết quả này.
import type { Guide } from '../../../lib/f0/rate.ts';
import { trackPitch, HOP } from '../../phong-thu/dsp/pitch.ts';
import { segment, tuningOf } from '../../phong-thu/dsp/segment.ts';

/** Nốt đã hát: [giây bắt đầu, giây kết thúc, nốt MIDI, độ to 0..1]. */
export type Sung = [a: number, b: number, m: number, v: number];
/** hits: chỗ bật tiếng [giây, độ nặng]. cents: cả bài hát cao (+) hay thấp (-) hơn đàn chuẩn bao nhiêu phần trăm nửa cung. */
export interface Heard { dur: number; cents: number; notes: Sung[]; hits: [number, number][] }

const r2 = (v: number) => Math.round(v * 100) / 100;

export function hear(x: Float32Array, sr: number, onStep?: (p: number) => void, guide?: Guide | null): Heard {
  const tr = trackPitch(x, sr, onStep, guide), { level } = tr, off = tuningOf(tr.midi), raw = segment(tr).filter(n => !isNaN(n.center));
  const loud = raw.map(n => { let m = -120; for (let f = n.a; f < n.b; f++) m = Math.max(m, level[f]); return m; }), top = [...loud].sort((a, b) => a - b)[Math.floor(loud.length * 0.95)] ?? 0;
  const notes: Sung[] = [];
  raw.forEach((n, i) => {
    const m = Math.round(n.center - off), last = notes.at(-1), v = r2(Math.max(0.05, Math.min(1, 10 ** ((loud[i] - top) / 30))));
    if (n.b - n.a < 6) { if (last && n.a * HOP - last[1] < 0.03) last[1] = r2(n.b * HOP); return; } // luyến lướt quá ngắn: tính vào nốt trước
    if (last && last[2] === m && n.a * HOP - last[1] < 0.03) { last[1] = r2(n.b * HOP); return; }
    notes.push([r2(n.a * HOP), r2(n.b * HOP), m, v]);
  });
  return { dur: x.length / sr, cents: Math.round(off * 100), notes, hits: attacks(notes, level) };
}

/** Chỗ bật tiếng: đầu nốt, và chỗ giọng nhỏ đi rồi to lại giữa một nốt (hai chữ liền nhau cùng cao độ). Tiếng ngân dài thì nặng hơn. */
function attacks(notes: Sung[], level: Float32Array): [number, number][] {
  const t: { t: number; k: number }[] = [];
  notes.forEach(([a], i) => { const p = notes[i - 1], joined = p && a - p[1] < 0.03; t.push({ t: a, k: joined ? 0.55 : 1 }); });
  for (const [a, b] of notes) for (let f = Math.round(a / HOP) + 10; f < Math.round(b / HOP) - 6; f++) {
    const low = level[f], up = Math.max(level[f + 4], level[f + 6] ?? -120), before = Math.max(level[f - 5], level[f - 8]);
    if (low <= level[f - 1] && low < level[f + 1] && up - low > 5 && before - low > 4) { t.push({ t: f * HOP + 0.03, k: 0.9 }); f += 8; }
  }
  t.sort((p, q) => p.t - q.t); const out: [number, number][] = [];
  t.forEach((h, i) => { const next = t[i + 1]?.t ?? h.t + 1; out.push([r2(h.t), r2(h.k * Math.sqrt(Math.min(1.2, Math.max(0.06, next - h.t))))]); });
  return out;
}
