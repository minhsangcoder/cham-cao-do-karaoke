// Dựng lịch nốt cho buổi luyện thanh và chấm điểm. Không phụ thuộc giao diện, kiểm thử được bằng Node.
import type { Vocalise } from '../content/vocalises';

export interface NoteEvent { t0: number; t1: number; midi: number; rep: number; cue?: boolean }
export interface Plan { notes: NoteEvent[]; end: number; beat: number; countIn: number }

/** Lịch: đếm 4 phách, mỗi lượt có 1 nốt mồi (nốt gốc) + 1 phách nghỉ, rồi đến mẫu. Lượt sau lên nửa cung. */
export function buildPlan(v: Vocalise, root: number, reps: number, bpm: number, descend = false): Plan {
  const beat = 60 / bpm, countIn = 4 * beat;
  const roots: number[] = [];
  for (let i = 0; i < reps; i++) roots.push(root + i);
  if (descend) for (let i = reps - 2; i >= 0; i--) roots.push(root + i);
  const notes: NoteEvent[] = [];
  let t = countIn;
  roots.forEach((r, rep) => {
    notes.push({ t0: t, t1: t + beat, midi: r, rep, cue: true });
    t += 2 * beat;
    for (const [s, b] of v.steps) { notes.push({ t0: t, t1: t + b * beat, midi: r + s, rep }); t += b * beat; }
    t += beat; // nghỉ trước lượt sau
  });
  return { notes, end: t, beat, countIn };
}

/** Số lượt tối đa để nốt cao nhất không vượt quá tầm giọng. */
export function maxReps(v: Vocalise, root: number, hi: number) {
  const top = Math.max(...v.steps.map(s => s[0]));
  return Math.max(1, hi - (root + top) + 1);
}

export interface Frame { t: number; m: number | null }
export interface NoteScore { idx: number; score: number; cents: number | null; hit: boolean }

/** Độ lệch cent của một khung so với nốt cần hát (gập quãng tám nếu cho phép). */
export function centsOff(m: number, target: number, anyOct: boolean) {
  let d = m - target;
  if (anyOct) d -= 12 * Math.round(d / 12);
  return d * 100;
}

/** Chấm một nốt: bỏ 25% đầu (thời gian phản ứng và độ trễ micro), tỉ lệ khung nằm trong ±tol cent. */
export function scoreNote(n: NoteEvent, frames: Frame[], tol: number, anyOct: boolean): { score: number; cents: number | null } {
  const a = n.t0 + (n.t1 - n.t0) * 0.25;
  const fs = frames.filter(f => f.t >= a && f.t <= n.t1);
  if (!fs.length) return { score: 0, cents: null };
  const voiced = fs.filter(f => f.m != null).map(f => centsOff(f.m!, n.midi, anyOct));
  const ok = voiced.filter(c => Math.abs(c) <= tol).length;
  const med = voiced.length ? voiced.slice().sort((x, y) => x - y)[voiced.length >> 1] : null;
  return { score: ok / fs.length, cents: med == null ? null : Math.round(med) };
}

export interface Summary { percent: number; hit: number; total: number; avgCents: number | null; perRep: number[] }
export function summarize(plan: Plan, scores: NoteScore[]): Summary {
  const sung = plan.notes.map((n, i) => ({ n, s: scores[i] })).filter(x => !x.n.cue && x.s);
  const hit = sung.filter(x => x.s.hit).length;
  const cs = sung.map(x => x.s.cents).filter((c): c is number => c != null && Math.abs(c) < 100);
  const reps = Math.max(0, ...plan.notes.map(n => n.rep)) + 1;
  const perRep = Array.from({ length: reps }, (_, r) => {
    const xs = sung.filter(x => x.n.rep === r);
    return xs.length ? Math.round(100 * xs.filter(x => x.s.hit).length / xs.length) : 0;
  });
  return { percent: sung.length ? Math.round(100 * hit / sung.length) : 0, hit, total: sung.length, avgCents: cs.length ? Math.round(cs.reduce((a, b) => a + b, 0) / cs.length) : null, perRep };
}
