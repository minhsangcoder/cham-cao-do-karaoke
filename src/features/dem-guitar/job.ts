// Dựng lịch của một lượt tập: các nhát cần quạt, tiếng gõ nhịp, hợp âm. Luyện điệu và Đệm theo bài đều ra cùng một kiểu lịch. Thuần tính toán.
import type { StepId, Strum } from '../../content/dem-guitar/dieu.ts';
import type { Bar } from './chart.ts';
import { notesOf, shapeOf, shiftName } from './shapes.ts';

/** slot: ô thứ mấy trong điệu, -1 nếu bước tập không theo điệu. */
export interface Stroke { t: number; up: boolean; slot: number; bar: number }
export interface Part { t0: number; t1: number; name: string; notes: number[] } // name: tên thế bấm; notes: nốt vang thật
/** Mọi mốc tính bằng giây, 0 là đầu ô nhịp đầu tiên. count: các tiếng gõ đếm vào, nằm trước 0. */
export interface Job {
  strokes: Stroke[]; beats: { t: number; strong: boolean }[]; count: number[]; parts: Part[]; bars: number[]; end: number;
  /** Đoạn nhạc phát kèm: từ giây from đến to của bài, phát ở tốc độ speed. */
  music?: { from: number; to: number; speed: number };
}

const part = (name: string, capo: number, t0: number, t1: number): Part => { const s = shapeOf(name); return { t0, t1, name, notes: s ? notesOf(s, capo) : [] }; };
const counting = (n: number, beat: number) => Array.from({ length: n }, (_, i) => (i - n) * beat);

export function drillJob(st: Strum, loop: string[], bpm: number, bars: number): Job {
  const beat = 60 / bpm, len = beat * st.meter, cells = st.meter * st.div;
  const strokes: Stroke[] = [], beats: Job['beats'] = [], parts: Part[] = [];
  for (let b = 0; b < bars; b++) {
    for (let k = 0; k < st.meter; k++) beats.push({ t: b * len + k * beat, strong: !k });
    for (let k = 0; k < cells; k++) { const slot = (b * cells + k) % st.pat.length, c = st.pat[slot]; if (c !== '-') strokes.push({ t: b * len + k * beat / st.div, up: c === 'U', slot, bar: b }); }
    const name = loop[b % loop.length], last = parts[parts.length - 1]; if (last?.name === name) last.t1 = (b + 1) * len; else parts.push(part(name, 0, b * len, (b + 1) * len));
  }
  return { strokes, beats, count: counting(st.meter, beat), parts, bars: Array.from({ length: bars }, (_, b) => b * len), end: bars * len };
}

/** bars: đoạn cần tập; first: số thứ tự ô đầu đoạn trong bài (để điệu dài hai ô rơi đúng chỗ). */
export function songJob(bars: Bar[], first: number, st: Strum, step: StepId, speed: number, capo: number): Job {
  const t0 = bars[0].beats[0], at = (t: number) => (t - t0) / speed, cells = st.meter * st.div;
  const strokes: Stroke[] = [], beats: Job['beats'] = [], parts: Part[] = [];
  bars.forEach((b, i) => {
    const edge = (k: number) => b.beats[k] ?? b.end;
    b.beats.forEach((t, k) => {
      beats.push({ t: at(t), strong: !k });
      if (step === 'phach') strokes.push({ t: at(t), up: false, slot: -1, bar: i });
      else if (step === 'doi') { if (b.ch.some(c => c[0] === k)) strokes.push({ t: at(t), up: false, slot: -1, bar: i }); }
      else for (let s = 0; s < st.div; s++) { const slot = ((first + i) * cells + k * st.div + s) % st.pat.length, c = st.pat[slot]; if (c !== '-') strokes.push({ t: at(t + (edge(k + 1) - t) * s / st.div), up: c === 'U', slot, bar: i }); }
    });
    b.ch.forEach(([k, name], j) => {
      const n = shiftName(name, -capo), a = at(edge(k)), z = at(edge(b.ch[j + 1]?.[0] ?? b.beats.length)), last = parts[parts.length - 1];
      if (last?.name === n) last.t1 = z; else parts.push(part(n, capo, a, z));
    });
  });
  const stop = bars[bars.length - 1].end, beat = at(stop) / beats.length;
  return { strokes, beats, count: counting(st.meter, beat), parts, bars: bars.map(b => at(b.beats[0])), end: at(stop), music: { from: t0, to: stop, speed } };
}
