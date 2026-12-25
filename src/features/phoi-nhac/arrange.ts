// Tự dựng nốt cho từng nhạc cụ từ hợp âm và kiểu chơi (content/phoi-nhac/kieu.ts). Cùng một bài luôn ra cùng một kết quả.
// Muốn khác đi thì đổi số biến thể (seed): 0 là đúng mẫu, số khác thì thêm bớt vài nốt cho đỡ lặp.
import { BASS, CHORD, DRUM, LEAD, type DrumPlay } from '../../content/phoi-nhac/kieu.ts';
import { bassOf, mod, nearest, strumNotes, tones, voicing } from './chords.ts';
import { LANES, type Chord, type LaneId, type Note, type Part, type Song, type Track } from './song.ts';

/** Bộ sinh số giả ngẫu nhiên có hạt giống. */
export function random(text: string) {
  let h = 1779033703; for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 3432918353) << 13 | h >>> 19;
  return () => { h |= 0; h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
type Rnd = () => number;
const C: Chord = { r: 0, q: '' };

/** Hợp âm đang vang ở mỗi nửa ô nhịp (ô trống thì giữ hợp âm trước). */
export function chordLine(p: Part, minor: boolean): Chord[] {
  let last = p.chords.find(Boolean) ?? (minor ? { r: 0, q: 'm' } : C); return Array.from({ length: p.bars * 2 }, (_, i) => last = p.chords[i] ?? last);
}
/** Các đoạn liền nhau cùng một hợp âm: [bước bắt đầu, bước kết thúc, hợp âm]. */
export function chordSpans(s: Pick<Song, 'spb' | 'minor'>, p: Part): [number, number, Chord][] {
  const half = s.spb / 2, out: [number, number, Chord][] = [];
  chordLine(p, s.minor).forEach((c, i) => { const l = out.at(-1); if (l && p.chords[i] == null) l[1] += half; else out.push([i * half, (i + 1) * half, c]); });
  return out;
}

/** Ký hiệu trống đổi ra độ mạnh. */
export const HIT: Record<string, number> = { X: 1, x: 0.84, o: 0.6, '-': 0.34, '2': 0.62, '3': 0.62, '4': 0.6 };
function drums(s: Song, p: Part, play: DrumPlay, seed: number, rnd: Rnd): Note[] {
  const S = s.spb, out: Note[] = [], put = (lane: LaneId, t: number, v: number) => out.push([t, 1, LANES.indexOf(lane), Math.min(1, v * (0.94 + rnd() * 0.1))]);
  const map: Partial<Record<LaneId, string>> = p.lv === 1 ? play.low ?? { ...play.lanes, kick: undefined, snare: undefined, clap: undefined, ohat: undefined } : { ...play.lanes, ...(p.lv === 3 ? play.high : {}) };
  const bigFill = p.lv > 1 && p.bars >= 4 && !!play.fill, from = p.bars * S - (S / 4) * (p.lv === 3 ? 2 : 1);
  for (const [lane, pat] of Object.entries(map) as [LaneId, string | undefined][]) {
    if (!pat) continue;
    for (let t = 0; t < p.bars * S; t++) {
      const ch = pat[t % pat.length], v = HIT[ch], inFill = bigFill && t >= from; if (!v || (inFill && lane !== 'kick')) continue;
      if (seed && ch !== 'X' && ch !== 'x' && rnd() < 0.14) continue;
      const n = +ch || 1; for (let k = 0; k < n; k++) put(lane, t + k / n, n > 1 ? v * (0.75 + 0.35 * k / n) : v);
    }
  }
  if (seed && map.kick) for (let b = 0; b < p.bars; b++) if (rnd() < 0.45) { const t = b * S + (S === 16 ? [3, 7, 10, 11, 14][Math.floor(rnd() * 5)] : [5, 8, 11][Math.floor(rnd() * 3)]); if (t < from && !out.some(n => n[2] === 0 && Math.abs(n[0] - t) < 1)) put('kick', t, 0.62); }
  if (bigFill) fill(play.fill!, from, p.bars * S, S, put, rnd);
  if (p.lv === 3 || (p.lv === 2 && p.kind === 'chorus')) put('crash', 0, 0.7);
  return out;
}
function fill(kind: NonNullable<DrumPlay['fill']>, a: number, b: number, S: number, put: (l: LaneId, t: number, v: number) => void, rnd: Rnd) {
  const n = b - a;
  if (kind === 'tom') { const seq: LaneId[] = ['snare', 'tom1', 'tom2', 'tom3']; for (let i = 0; i < n; i++) if (S === 12 || i % 2 === 0 || rnd() < 0.55) put(seq[Math.min(3, Math.floor(i / n * 4))], a + i, 0.62 + 0.35 * i / n); }
  if (kind === 'snare') for (let i = 0; i < n; i++) put('snare', a + i, 0.35 + 0.6 * i / n);
  if (kind === 'clap') for (const i of [0, n / 2, n * 0.75]) put('clap', a + Math.floor(i), 0.8);
  if (kind === 'roll') { for (let i = 0; i < n; i++) for (let k = 0; k < (i > n / 2 ? 3 : 2); k++) put('hat', a + i + k / (i > n / 2 ? 3 : 2), 0.4 + 0.4 * i / n); put('snare', a + (S === 16 ? n - 2 : n - 3), 0.8); }
}

/** Hợp âm đổi lúc nốt trước còn ngân: bass về nốt gốc, còn lại đánh lại y như cũ. */
const restrike = (ch: string) => (/[1-9as]/.test(ch) ? '1' : ch);
/** Đi qua chuỗi ký hiệu: mỗi ký hiệu ngân tới ký hiệu kế tiếp, tới dấu nghỉ "_", hoặc tới lúc đổi hợp âm. */
function walk(s: Song, p: Part, pat: string, f: (ch: string, t: number, d: number, chord: Chord, next: Chord) => void) {
  const spans = chordSpans(s, p), end = p.bars * s.spb; let held = '';
  spans.forEach(([a, b, c], i) => {
    const next = (spans[i + 1] ?? spans[0])[2]; let t = a;
    while (t < b) {
      const ch = pat[t % pat.length]; let e = t + 1; while (e < b && pat[e % pat.length] === '.') e++;
      if (ch !== '.') held = ch === '_' ? '' : ch;
      if (held && (ch !== '.' || t === a)) f(ch === '.' ? restrike(held) : ch, t, Math.min(e, end) - t, c, next); // hợp âm đổi giữa lúc đang ngân thì đánh lại
      t = e;
    }
  });
}

function bass(s: Song, p: Part, id: string, seed: number, rnd: Rnd): Note[] {
  const pl = BASS.find(x => x.id === id) ?? BASS[0], out: Note[] = [], low = pl.low ?? 28;
  walk(s, p, p.lv === 1 && pl.calm ? pl.calm : pl.pat, (ch, t, d, c, next) => {
    let root = low; while (mod(root) !== bassOf(c, s.key)) root++;
    const pcs = tones(c, s.key), third = pcs[1], seventh = pcs[3] ?? pcs[0]; let m = root, slide: number | undefined;
    if (seed && ch === '1' && t % (s.spb / 4) && rnd() < 0.3) ch = rnd() < 0.5 ? '5' : '8';
    if (ch === '5') m = nearest(root + 6, [pcs[2] ?? pcs[1]]); if (ch === '8') m = root + 12; if (ch === '3') m = nearest(root + 4, [third]); if (ch === '7') m = nearest(root + 10, [seventh]);
    if (ch === 'a') { let to = low; while (mod(to) !== bassOf(next, s.key)) to++; m = to + (to > root ? -1 : 1); if (m === root) m = to; }
    if (ch === 's') { let to = low; while (mod(to) !== bassOf(next, s.key)) to++; slide = to === root ? 12 : to - root; }
    const v = (t % (s.spb / 4) ? 0.74 : 0.86) * (0.95 + rnd() * 0.08); const len = Math.max(0.5, d * (pl.len ?? 0.94)); out.push(slide ? [t, len, m, v, slide] : [t, len, m, v]);
  });
  return out;
}

function chordsPart(s: Song, p: Part, id: string, seed: number, rnd: Rnd, mid: number): Note[] {
  const pl = CHORD.find(x => x.id === id) ?? CHORD[0], out: Note[] = [], len = pl.len ?? 0.96;
  const layers = p.lv === 1 && pl.calm ? pl.calm : p.lv === 3 && pl.full ? pl.full : pl.pat, shift = seed ? Math.floor(rnd() * 3) - 1 : 0;
  for (const pat of layers) {
    let prev: number[] | null = null, last: Chord | null = null, v0: number[] = [];
    walk(s, p, pat, (ch, t, d, c) => {
      if (c !== last) { v0 = voicing(c, s.key, mid + shift * 4, prev); prev = v0; last = c; }
      let low = 36; while (mod(low) !== bassOf(c, s.key)) low++;
      const soft = 0.9 + rnd() * 0.14, add = (m: number, v: number, dt = 0, dd = d) => out.push([t + dt, Math.max(0.4, dd * len - dt), m, Math.min(1, v * soft)]);
      if (ch === 'x' || ch === 'X' || ch === 'o') { if (seed && ch === 'o' && rnd() < 0.25) return; v0.forEach(m => add(m, ch === 'X' ? 0.9 : ch === 'o' ? 0.5 : 0.7)); }
      else if (ch === 'l') { add(low, 0.72); if (p.lv === 3) add(low + 12, 0.5); }
      else if (ch === 'h') v0.slice(-2).forEach(m => add(m, 0.56));
      else if (ch === 'D' || ch === 'd' || ch === 'U' || ch === 'u') {
        const g = strumNotes(c, s.key), set = ch.toUpperCase() === 'D' ? g : g.slice(-4).reverse(), v = ch === 'D' ? 0.8 : ch === 'U' ? 0.62 : 0.42; if (seed && v < 0.5 && rnd() < 0.2) return;
        set.forEach((m, i) => add(m, v * (1 - i * 0.03), i * 0.09));
      } else if (ch === 'c') strumNotes(c, s.key).slice(1, 5).forEach(m => add(m, 0.5, 0, 0.5));
      else if (/\d/.test(ch)) { // rải: 0 là nốt trầm, 1.. là các nốt hợp âm xếp dần lên
        const k = +ch, up = [...v0, ...v0.map(m => m + 12)]; add(k === 0 ? low + (mid > 66 ? 12 : 0) : up[Math.min(up.length - 1, k - 1)], k === 0 ? 0.72 : 0.6, 0, Math.min(p.bars * s.spb - t, Math.max(d, pl.ring ?? 0)));
      }
    });
  }
  return out;
}

const PENTA = [[0, 2, 4, 7, 9], [0, 3, 5, 7, 10]];
function lead(s: Song, p: Part, id: string, seed: number, rnd: Rnd): Note[] {
  const pl = LEAD.find(x => x.id === id) ?? LEAD[0], line = chordLine(p, s.minor), half = s.spb / 2, scale = PENTA[+s.minor], out: Note[] = [], size = pl.bars * s.spb;
  const top = (s.key > 7 ? s.key - 12 : s.key) + (pl.base ?? 72), flip = seed ? Math.floor(rnd() * 4) : 0;
  for (let b = 0; b < p.bars * s.spb; b += size) for (const [t0, d, g0] of pl.notes) {
    const t = b + t0; if (t >= p.bars * s.spb) continue;
    let g = flip === 1 ? -g0 + 4 : flip === 2 ? g0 + 1 : flip === 3 && t0 >= size / 2 ? g0 - 1 : g0; if (seed && rnd() < 0.12) g += rnd() < 0.5 ? 1 : -1;
    let m = top + scale[((g % 5) + 5) % 5] + 12 * Math.floor(g / 5); const pcs = tones(line[Math.floor(t / half)], s.key);
    if (d >= s.spb / 8 && (t % (s.spb / 4) === 0 || d >= s.spb / 4)) m = nearest(m, pcs); // nốt dài hoặc nằm đúng phách thì đứng vào nốt hợp âm
    out.push([t, Math.min(d, p.bars * s.spb - t) * 0.95, m, (t % (s.spb / 4) ? 0.66 : 0.8) * (0.94 + rnd() * 0.1)]);
  }
  return out;
}

/** Quãng chơi hợp âm hợp với nhạc cụ. */
const MID: Record<string, number> = { 'dan-tranh': 67, 'hop-nhac': 76, chuong: 72, harp: 67, 'guitar-dien': 60, 'guitar-go': 59, 'guitar-thep': 59, 'guitar-bit': 55, 'guitar-reo': 52, day: 64, pluck: 67, 'day-bung': 67 };

const cache = new WeakMap<Part, Map<string, Note[]>>();
/** Nốt của một nhạc cụ trong một đoạn, theo thứ tự thời gian. Đã sửa tay thì lấy bản sửa. */
export function notesOf(s: Song, p: Part, t: Track): Note[] {
  const lane = p.tr[t.id]; if (!lane?.on || (t.clip && t.clip.mode === 'lap')) return []; if (lane.notes) return lane.notes; if (t.clip) return [];
  const play = lane.play ?? t.play, k = [t.id, t.kind, t.inst, play, s.key, s.minor, s.spb].join('|'); let m = cache.get(p); if (!m) cache.set(p, m = new Map());
  const old = m.get(k); if (old) return old;
  const rnd = random(`${t.id}|${p.id}|${lane.seed}`);
  const out = t.kind === 'drum' ? drums(s, p, DRUM.find(x => x.id === play) ?? DRUM[0], lane.seed, rnd) : t.kind === 'bass' ? bass(s, p, play, lane.seed, rnd) : t.kind === 'chord' ? chordsPart(s, p, play, lane.seed, rnd, MID[t.inst] ?? 62) : lead(s, p, play, lane.seed, rnd);
  out.sort((a, b) => a[0] - b[0]); m.set(k, out); return out;
}
