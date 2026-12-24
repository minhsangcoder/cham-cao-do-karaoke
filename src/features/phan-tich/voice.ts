// Chế độ Giọng hát mộc (thu giọng không có nhạc): đoán tông và nhịp từ chính các nốt hát, gợi ý hợp âm đệm.
import { chordName, type Chord } from './chords';
import { detectKeys, type Key } from '../../lib/key';
import type { Melody, MNote } from './melody';
import { detectTempo, type Tempo } from '../../lib/tempo';

/** Trọng số 12 nốt để đoán tông: thời lượng, cộng thêm nốt cuối mỗi câu (câu hát hay kết ở nốt chủ). */
export function voiceKeys(m: Melody): Key[] {
  const w = [...m.weights], tot = w.reduce((a, b) => a + b, 0) || 1;
  for (const p of m.phrases) { const last = p.notes[p.notes.length - 1]; w[((last.midi % 12) + 12) % 12] += 0.25 * tot / m.phrases.length; }
  return detectKeys(w);
}

/** Nhịp từ lúc bắt đầu các nốt (giọng mộc không có trống nên dựa vào chỗ vào nốt). */
export function voiceTempo(notes: MNote[], duration: number): Tempo {
  const hop = 0.01, x = new Float32Array(Math.ceil(duration / hop) + 1);
  for (const n of notes) { const i = Math.round(n.t0 / hop); if (i < x.length) x[i] += Math.min(1, 0.3 + (n.t1 - n.t0)); }
  return detectTempo(x, hop);
}

const MAJ_DEG: [number, boolean][] = [[0, false], [2, true], [4, true], [5, false], [7, false], [9, true]];   // I ii iii IV V vi
const MIN_DEG: [number, boolean][] = [[0, true], [3, false], [5, true], [7, false], [7, true], [8, false], [10, false]]; // i III iv V v VI VII
const triad = (r: number, minor: boolean) => [r, (r + (minor ? 3 : 4)) % 12, (r + 7) % 12];

/** Gợi ý hợp âm mỗi ô nhịp (4 phách): chọn hợp âm trong tông chứa nhiều nốt hát nhất, câu cuối ưu tiên về hợp âm chủ. */
export function harmonize(m: Melody, key: Key, tempo: Tempo, end: number): Chord[] {
  const bar = 4 * 60 / tempo.bpm, t0 = tempo.beats[0] ?? 0, cands = (key.minor ? MIN_DEG : MAJ_DEG).map(([d, mi]) => [(key.tonic + d) % 12, mi] as [number, boolean]);
  const out: Chord[] = [];
  const starts: number[] = [];
  for (let t = t0 - bar * Math.ceil(t0 / bar); t < end; t += bar) starts.push(Math.max(0, t));
  for (const a of starts) {
    const b = Math.min(end, a + bar), w = new Array(12).fill(0);
    for (const n of m.notes) { const o = Math.min(b, n.t1) - Math.max(a, n.t0); if (o > 0) w[((n.midi % 12) + 12) % 12] += o; }
    const tot = w.reduce((x, y) => x + y, 0);
    if (!tot) { if (out.length) out[out.length - 1].t1 = b; continue; } // ô không có nốt: giữ hợp âm trước
    const endsPhrase = m.phrases.some(p => p.t1 > a && p.t1 <= b + 0.3);
    let best = cands[0], bs = -1e9;
    for (const [r, mi] of cands) {
      const tones = triad(r, mi);
      let s = w.reduce((acc, v, p) => acc + v * (tones.includes(p) ? 1 : -0.35), 0) + 0.3 * w[r];
      if (r === key.tonic) s += (endsPhrase ? 0.35 : 0.08) * tot;
      if (out.length && out[out.length - 1].root === r && out[out.length - 1].minor === mi) s += 0.05 * tot; // đỡ đổi hợp âm vụn
      if (s > bs) { bs = s; best = [r, mi]; }
    }
    const [r, mi] = best, last = out[out.length - 1];
    if (last && last.root === r && last.minor === mi) last.t1 = b;
    else out.push({ t0: a, t1: b, root: r, minor: mi, name: chordName(r, mi), notes: triad(r, mi) });
  }
  return out;
}
