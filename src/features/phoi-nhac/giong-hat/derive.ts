// Từ bản hát đã nghe và thể loại người dùng chọn, dựng cả bài Phối nhạc: nhịp, tông, hợp âm, đoạn nào là lời, đoạn nào là điệp khúc.
// Chạy lại được bất cứ lúc nào mà không cần file âm thanh, nên đổi thể loại hay sửa nhịp là có beat mới ngay.
import { styleOf, type BeatStyle } from '../../../content/phoi-nhac/the-loai.ts';
import { makePart, newTrack } from '../build.ts';
import { mod } from '../chords.ts';
import { newId, type Chord, type Level, type Part, type PartKind, type Song } from '../song.ts';
import { beatOf, follow, pinsOf, tempoChoices, timeOf, type Pins } from './beat.ts';
import { harmonize, toChord, type BeatNote } from './harmony.ts';
import type { Heard } from './hear.ts';

/** Thứ người dùng đã tự sửa; để trống thì web đoán. click: hát theo gõ nhịp nên biết chắc nhịp. song: nhịp nghe được từ nhạc nền của file. */
export interface Fix { bpm?: number; shift?: number; major?: number; minor?: boolean; click?: { bpm: number; at: number }; song?: { bpm: number; beats: number[]; downbeats?: number[] } }
/** Bản hát gắn vào bài. zero: phách của bản hát trùng với bước đầu tiên của bài. home: mỗi đoạn lúc mới dựng bắt đầu ở phách nào, dài mấy phách.
 * key: tông lúc dựng, để đổi tông thì giọng đi theo. */
export interface Sing {
  take: string; heard: Heard; fix: Fix; tempos: number[]; tempo: number; pins: Pins; zero: number; shift: number; major: number;
  key: number; home: [id: string, from: number, len: number][]; span: [number, number]; vol: number; mute?: boolean;
}

/** Màu hợp âm theo thể loại, cho sáu bậc I ii iii IV V vi. */
const COLOR: Record<string, string[]> = {
  lofi: ['maj9', 'm9', 'm7', 'maj9', '9', 'm9'], rnb: ['maj7', 'm9', 'm7', 'maj7', '9', 'm9'], citypop: ['maj7', 'm7', 'm7', 'maj7', '9', 'm7'], boombap: ['maj7', 'm7', 'm7', 'maj7', '7', 'm7'], ballad: ['', 'm7', 'm', '', '', 'm'],
};
const paint = (c: number, minor: boolean, st: BeatStyle): Chord => { const x = toChord(c, minor), q = COLOR[st.id]?.[c]; return q == null ? x : { ...x, q }; };

/** Bỏ tiếng động nhỏ trước khi vào hát và sau khi hát xong. */
function trim(notes: BeatNote[]): BeatNote[] {
  const mid = [...notes].sort((p, q) => p[2] - q[2])[notes.length >> 1][2], real = (n: BeatNote) => n[3] >= 0.25 && n[1] - n[0] > 0.18 && Math.abs(n[2] - mid) < 10; let a = notes.findIndex((n, i) => real(n) && notes.slice(i, i + 5).filter(real).length >= Math.min(3, notes.length - i)), b = notes.length - 1; if (a < 0) a = 0; while (b > a && !real(notes[b])) b--;
  return notes.slice(a, b + 1);
}

/** Chia bài thành các quãng 8 ô nhịp: quãng hát cao và to nhất là điệp khúc, còn lại là lời. */
function plan(notes: BeatNote[], bars: number): { kind: PartKind; bars: number; lv: Level }[] {
  if (bars <= 12) return [{ kind: 'chorus', bars, lv: 2 }];
  const size: number[] = []; for (let left = bars; left > 0; left -= size.at(-1)!) size.push(left === 12 ? 12 : Math.min(8, left));
  let at = 0; const heat = size.map(n => { const a = at * 4, b = (at += n) * 4; let s = 0, w = 0; for (const [p, q, m, v] of notes) if (p >= a && p < b) { const d = Math.min(2, q - p); s += d * (m + 5 * v); w += d; } return w > 2 ? s / w : -Infinity; });
  const real = heat.filter(isFinite), hi = Math.max(...real), lo = Math.min(...real), chorus = heat.map((h, i) => (hi - lo < 1.2 ? i === heat.length - 1 : h > lo + 0.55 * (hi - lo))), first = chorus.indexOf(true), last = chorus.lastIndexOf(true), many = chorus.filter(Boolean).length > 1;
  return size.map((n, i) => (chorus[i] ? { kind: 'chorus', bars: n, lv: many && i === last ? 3 : 2 } : { kind: 'verse', bars: n, lv: i === 0 && first > 1 ? 1 : 2 }));
}

/** Tốc độ bài gốc, gấp đôi và một nửa của nó, hợp với thể loại nhất đứng đầu. */
const near = (b: number, [lo, hi]: [number, number]) => [b, b * 2, b / 2].filter(v => v >= 45 && v <= 190).sort((p, q) => Math.abs(Math.log(p * p / lo / hi)) - Math.abs(Math.log(q * q / lo / hi)));
const nameOf = (style: string) => `Beat ${styleOf(style).name} theo giọng`;
export const TOO_FEW = 'Nghe được quá ít nốt hát. Thu lại ở chỗ yên tĩnh, hát rõ hơn và dài hơn 10 giây nhé.';

/** Dựng bài. old: bài đang có, để giữ mã, tên và độ to của giọng khi dựng lại. */
export function deriveSong(heard: Heard, style: string, take: string, fix: Fix = {}, old?: Song): Song {
  if (heard.notes.length < 8) throw new Error(TOO_FEW);
  const st = styleOf(style), ba = st.spb === 12, guess = fix.song ? near(fix.song.bpm, st.range) : tempoChoices(heard.hits, st.range, ba), want = fix.bpm ?? guess[0];
  let pins: Pins, bpm: number;
  if (fix.click) { const b = fix.bpm ?? fix.click.bpm; bpm = b; const f = (t: number) => (t - fix.click!.at) * b / 60; pins = [[0, f(0)], [heard.dur + 1, f(heard.dur + 1)]]; }
  else if (fix.song) { const k = [0.5, 1, 2].reduce((a, m) => (Math.abs(want / fix.song!.bpm - m) < Math.abs(want / fix.song!.bpm - a) ? m : a)); bpm = fix.song.bpm * k; pins = pinsOf(fix.song.beats, fix.song.downbeats).map(([t, u]) => [t, u * k]); } // cả bài đếm nhanh gấp đôi hay chậm một nửa tùy thể loại
  else ({ bpm, pins } = follow(heard.hits, want, ba));
  const tempos = [...(fix.click ? [fix.click.bpm, fix.click.bpm * 2, fix.click.bpm / 2].filter(b => b >= 45 && b <= 190) : guess)]; if (!tempos.some(b => Math.abs(b - want) < 1) && !fix.click) tempos.push(want);
  const real = (b: number) => { const k = [0.5, 1, 2].find(m => Math.abs(b / want - m) < 0.03 * m); return Math.round((k ? bpm * k : b) * 10) / 10; }; // số đo kỹ hơn sau khi dò phách
  const all = trim(heard.notes.map(([a, b, m, v]): BeatNote => [beatOf(pins, a), beatOf(pins, b), m, v])), base = Math.floor(all[0][0] / 4) * 4 - 4, notes = all.map(([a, b, m, v]): BeatNote => [a - base, b - base, m, v]);
  // tìm phách đầu ô nhịp; tiếng lấy đà trước ô đầu tiên (chưa tới hai phách) thì nằm trong phần mở đầu
  const h = harmonize(notes, { major: fix.major, minor: fix.minor, shift: fix.shift ?? (fix.song?.downbeats ? 0 : undefined) }); let skip = Math.floor((notes[0][0] - h.shift) / 4); if (notes[0][0] - h.shift - skip * 4 > 2.4) skip++; skip = Math.max(0, skip);
  const from = h.shift + skip * 4, sung = notes.map(([a, b, m, v]): BeatNote => [a - from, b - from, m, v]), need = Math.max(1, Math.floor((sung.at(-1)![0] + 0.25) / 4) + 1), bars = Math.max(4, Math.ceil(need / 4) * 4), deg = h.bars.slice(skip), line = Array.from({ length: bars }, (_, i) => deg[i] ?? deg[i - 4] ?? deg[i % deg.length]);
  const minor = h.minor, key = mod(h.major + (minor ? 9 : 0)), cells = (list: number[]) => list.flatMap(c => [paint(c, minor, st), null]), lead = bpm < 90 ? 2 : 4, home: Sing['home'] = [];
  const part = (id: string, kind: PartKind, n: number, lv: Level, list: number[]): Part => ({ ...makePart(st, id, kind, n, lv, '', minor), chords: cells(list) });
  const parts = [part('mo-dau', 'intro', lead, 1, line.slice(0, 4).slice(-lead))]; let at = 0;
  plan(sung, bars).forEach((p, i) => {
    const x = part(`hat-${i + 1}`, p.kind, p.bars, p.lv, line.slice(at, at + p.bars)); home.push([x.id, (lead + at) * 4, p.bars * 4]); at += p.bars;
    for (const t of st.tracks) if (t.kind === 'lead' && !t.on.includes('v')) x.tr[t.id] = { ...x.tr[t.id], on: false }; // nhạc cụ chạy giai điệu nhường chỗ cho giọng hát
    parts.push(x);
  });
  const home1 = minor ? 5 : 0; parts.push(part('ket', 'outro', 4, 1, [...line.slice(0, 3), home1])); home.unshift(['mo-dau', 0, lead * 4]); home.push(['ket', (lead + bars) * 4, 16]);
  const sing: Sing = { take, heard, fix, tempos: tempos.map(b => real(b)), tempo: real(want), pins: pins.map(([t, u]) => [t, Math.round(u * 1000) / 1000]), zero: base + from - lead * 4, shift: h.shift, major: h.major, key, home, span: [timeOf(pins, all[0][0]), timeOf(pins, all.at(-1)![1])], vol: old?.sing?.vol ?? 70, mute: old?.sing?.mute };
  return { v: 1, id: old?.id ?? newId(), name: old && old.name !== nameOf(old.style) ? old.name : nameOf(st.id), style: st.id, bpm: Math.round(bpm), swing: st.swing, key, minor, spb: st.spb, vinyl: st.vinyl ?? 0, tracks: st.tracks.map(t => newTrack(t.id, t.kind, t.inst, t.play, t.mix)), parts, order: parts.map(p => p.id), sing };
}

/** Dựng lại bài đang mở với thể loại hoặc phần sửa mới. */
export const redo = (s: Song, c: { style?: string; fix?: Partial<Fix> }): Song => (s.sing ? deriveSong(s.sing.heard, c.style ?? s.style, s.sing.take, { ...s.sing.fix, ...(c.style && !s.sing.fix.click ? { bpm: undefined, shift: undefined } : {}), ...c.fix }, s) : s);
