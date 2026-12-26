// Đọc chuỗi bản nhạc thành danh sách ô nhịp và nốt.
// Các phần cách nhau bằng dấu cách:
//   C4:4        nốt Đô 4, độ dài 1/4 (nốt đen). Độ dài: 1 tròn, 2 trắng, 4 đen, 8 móc đơn, 16 móc kép. Không ghi thì là nốt đen.
//   F#4:8  Bb3:2.   thăng, giáng, chấm dôi. Luôn viết đúng nốt nghe được, dấu hóa tự hiện khi cần (theo hóa biểu và ô nhịp).
//   C4+E4+G4:2  hợp âm.      r:4  dấu lặng.
//   Ghi thêm sau độ dài: ~ nối sang nốt sau, { bắt đầu luyến, } hết luyến, > nhấn, ^ mắt ngỗng, =chữ ghi bên dưới (dấu _ là dấu cách).
//   |  vạch nhịp, || vạch kép, |. vạch kết thúc, |: và :| nhắc lại, (3 ... )  chùm ba.
import type { ScoreSpec } from '../../content/nhac-ly/types';
import { Q } from './meters';

export interface Pitch { step: number; alter: number; midi: number } // step: thứ tự tên nốt tính từ C0
export interface Note {
  pitches: Pitch[];       // rỗng là dấu lặng
  dur: number;            // 1, 2, 4, 8, 16
  dots: number;
  ticks: number;          // độ dài thật, 48 = nốt đen
  at: number;             // vị trí trong ô nhịp
  id: number;             // thứ tự trong cả đoạn
  tie: boolean; slurStart: boolean; slurEnd: boolean; accent: boolean; fermata: boolean;
  tuplet: number;         // số thứ tự chùm ba, 0 là không thuộc chùm nào
  label?: string;
}
export type BarEnd = '' | '|' | '||' | '|.' | ':|';
export interface Bar { notes: Note[]; ticks: number; start: boolean /* có dấu |: ở đầu */; end: BarEnd }

const LETTERS = 'CDEFGAB', SEMI = [0, 2, 4, 5, 7, 9, 11];

export function parsePitch(s: string): Pitch {
  const m = /^([A-G])([#b]?)(\d)$/.exec(s);
  if (!m) throw new Error('Không đọc được nốt: ' + s);
  const l = LETTERS.indexOf(m[1]), alter = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0, oct = Number(m[3]);
  return { step: oct * 7 + l, alter, midi: (oct + 1) * 12 + SEMI[l] + alter };
}

export function parseScore(spec: ScoreSpec): Bar[] {
  const bars: Bar[] = [], fresh = (start = false): Bar => ({ notes: [], ticks: 0, start, end: '' });
  let bar = fresh(), id = 0, tuplet = 0, tuplets = 0;
  const close = (end: BarEnd) => { bar.end = end; bars.push(bar); bar = fresh(); };
  for (const tok of spec.v.trim().split(/\s+/)) {
    if (tok === '|:') { if (bar.notes.length) close('|'); bar.start = true; continue; }
    if (tok === '|' || tok === '||' || tok === '|.' || tok === ':|') { close(tok); continue; }
    if (tok === '(3') { tuplet = ++tuplets; continue; }
    if (tok === ')') { tuplet = 0; continue; }
    const m = /^([A-Gr][^:=~{}>^]*)(?::(16|8|4|2|1)(\.*))?([~{}>^]*)(?:=(.+))?$/.exec(tok);
    if (!m) throw new Error('Không đọc được: ' + tok);
    const dur = Number(m[2] ?? 4), dots = (m[3] ?? '').length, f = m[4];
    let ticks = 4 * Q / dur;
    ticks = dots === 1 ? ticks * 1.5 : dots === 2 ? ticks * 1.75 : ticks;
    if (tuplet) ticks = ticks * 2 / 3;
    bar.notes.push({
      pitches: m[1] === 'r' ? [] : m[1].split('+').map(parsePitch).sort((a, b) => a.step - b.step),
      dur, dots, ticks, at: bar.ticks, id: id++, tuplet,
      tie: f.includes('~'), slurStart: f.includes('{'), slurEnd: f.includes('}'), accent: f.includes('>'), fermata: f.includes('^'),
      label: m[5]?.replace(/_/g, ' '),
    });
    bar.ticks += ticks;
  }
  if (bar.notes.length) bars.push(bar);
  return bars;
}
