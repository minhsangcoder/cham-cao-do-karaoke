// Chép giai điệu từ đường cao độ giọng: cắt nốt, làm tròn về phím đàn, chia câu, đo độ chuẩn của người hát.
import { segmentNotes } from '../../lib/notes';

export interface MNote { t0: number; t1: number; midi: number; raw: number }
export interface MPhrase { t0: number; t1: number; notes: MNote[] }
export interface Melody {
  notes: MNote[]; phrases: MPhrase[];
  low: number; high: number;            // nốt thấp/cao nhất (bỏ 3% ngoại lai)
  tuning: number;                       // cent: cả bài lệch so với đàn chuẩn A440
  inTune: number;                       // % nốt nằm trong ±30 cent quanh phím đàn (sau khi trừ lệch chung)
  weights: number[];                    // thời lượng theo 12 nốt, để đoán tông
}

const wrap = (x: number) => x - Math.round(x);

export function transcribe(midi: Float32Array, hop: number): Melody {
  // lệch chung của cả bài (ca sĩ/bản thu có thể không chuẩn A440)
  const fr: number[] = [];
  for (const v of midi) if (!isNaN(v)) fr.push(wrap(v));
  let sx = 0, sy = 0;
  for (const d of fr) { sx += Math.cos(2 * Math.PI * d); sy += Math.sin(2 * Math.PI * d); }
  const tun = Math.atan2(sy, sx) / (2 * Math.PI);
  const raw = segmentNotes(midi, hop, 0.1);
  const notes: MNote[] = [];
  for (const n of raw) {
    const m = Math.round(n.midi - tun), last = notes[notes.length - 1];
    if (last && last.midi === m && n.t0 - last.t1 < 0.08) { last.t1 = n.t1; continue; } // nối nốt bị ngắt vụn
    notes.push({ t0: n.t0, t1: n.t1, midi: m, raw: n.midi });
  }
  const phrases: MPhrase[] = [];
  for (const n of notes) {
    const p = phrases[phrases.length - 1];
    if (p && n.t0 - p.t1 < 0.6) { p.notes.push(n); p.t1 = n.t1; } else phrases.push({ t0: n.t0, t1: n.t1, notes: [n] });
  }
  const ms = notes.map(n => n.midi).sort((a, b) => a - b), q = Math.floor(ms.length * 0.03);
  const weights = new Array(12).fill(0);
  for (const n of notes) weights[((n.midi % 12) + 12) % 12] += n.t1 - n.t0;
  const devs = notes.map(n => Math.abs(n.raw - tun - n.midi));
  return {
    notes, phrases, low: ms[q] ?? 0, high: ms[ms.length - 1 - q] ?? 0, tuning: Math.round(tun * 100),
    inTune: devs.length ? Math.round(100 * devs.filter(d => d <= 0.3).length / devs.length) : 0, weights,
  };
}

/** Karaoke đôi khi có đàn chạy giai điệu: chỉ nhận nếu dò được đủ nốt, ở tầm cao vừa phải. */
export function guideMelody(m: Melody) {
  if (m.notes.length < 25) return null;
  const mid = m.notes.map(n => n.midi).sort((a, b) => a - b)[m.notes.length >> 1];
  const covered = m.notes.reduce((s, n) => s + n.t1 - n.t0, 0);
  return mid >= 57 && covered > 15 ? m : null;
}
