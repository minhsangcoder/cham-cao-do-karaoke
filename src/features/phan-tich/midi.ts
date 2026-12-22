// Ghi file MIDI (chuẩn SMF loại 1) từ kết quả phân tích: rãnh giai điệu, bass và hợp âm, mở được trong FL Studio, GarageBand, MuseScore...
import { voicing, type Chord } from './chords';
import type { MNote } from './melody';

const PPQ = 480;
interface Ev { tick: number; data: number[] }
export interface MidiTrack { name: string; program: number; channel: number; notes: { t0: number; t1: number; midi: number; vel?: number }[] }

/** Số nguyên viết theo kiểu độ dài thay đổi của MIDI (7 bit mỗi byte). */
function vlq(n: number) {
  const out = [n & 0x7f];
  while ((n >>= 7)) out.unshift((n & 0x7f) | 0x80);
  return out;
}
const u32 = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const text = (s: string) => Array.from(new TextEncoder().encode(s));

function chunk(id: string, body: number[]) { return [...text(id), ...u32(body.length), ...body]; }

function trackBytes(evs: Ev[]) {
  evs.sort((a, b) => a.tick - b.tick || (a.data[0] & 0xf0) - (b.data[0] & 0xf0)); // cùng lúc thì tắt nốt (0x80) trước khi bật
  const body: number[] = []; let last = 0;
  for (const e of evs) { body.push(...vlq(Math.max(0, e.tick - last)), ...e.data); last = Math.max(last, e.tick); }
  body.push(0, 0xff, 0x2f, 0);
  return chunk('MTrk', body);
}

/** Tạo file MIDI. `bpm` để ghi nhịp; thời gian nốt tính bằng giây. */
export function buildMidi(bpm: number, tracks: MidiTrack[]): Blob {
  const tk = (s: number) => Math.round(s * bpm / 60 * PPQ);
  const us = Math.round(60e6 / bpm);
  const head = chunk('MThd', [0, 1, 0, tracks.length + 1, PPQ >> 8, PPQ & 255]);
  const tempo = trackBytes([{ tick: 0, data: [0xff, 0x51, 3, (us >> 16) & 255, (us >> 8) & 255, us & 255] }, { tick: 0, data: [0xff, 0x58, 4, 4, 2, 24, 8] }]);
  const bytes = [...head, ...tempo];
  for (const t of tracks) {
    // tên rãnh bỏ dấu, vì nhiều phần mềm nhạc đọc sai chữ có dấu
    const name = text(t.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'));
    const evs: Ev[] = [{ tick: 0, data: [0xff, 0x03, ...vlq(name.length), ...name] }, { tick: 0, data: [0xc0 | t.channel, t.program] }];
    for (const n of t.notes) {
      const m = Math.max(0, Math.min(127, Math.round(n.midi)));
      evs.push({ tick: tk(n.t0), data: [0x90 | t.channel, m, n.vel ?? 90] }, { tick: Math.max(tk(n.t0) + 1, tk(n.t1)), data: [0x80 | t.channel, m, 0] });
    }
    bytes.push(...trackBytes(evs));
  }
  return new Blob([new Uint8Array(bytes)], { type: 'audio/midi' });
}

/** Ghép các rãnh có sẵn từ kết quả phân tích. */
export function analysisTracks(melody: MNote[] | null, melodyName: string, bass: MNote[] | null, chords: Chord[]): MidiTrack[] {
  const out: MidiTrack[] = [];
  if (melody?.length) out.push({ name: melodyName, program: 0, channel: 0, notes: melody });
  if (bass?.length) out.push({ name: 'Bass', program: 33, channel: 1, notes: bass.map(n => ({ ...n, midi: n.midi < 28 ? n.midi + 12 : n.midi })) });
  if (chords.length) out.push({ name: 'Hợp âm', program: 0, channel: 2, notes: chords.flatMap(c => voicing(c).map(m => ({ t0: c.t0, t1: c.t1, midi: m, vel: 60 }))) });
  return out;
}
