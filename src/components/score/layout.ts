// Tính chỗ đặt từng ký hiệu của bản nhạc (hàm thuần, không vẽ). Một khe nhạc = 10 đơn vị, dòng dưới cùng ở y = 40.
import type { Clef, ScoreSpec } from '../../content/nhac-ly/types';
import { GLYPHS, type GlyphName } from './glyphs.gen';
import { METERS, Q } from './meters';
import { parseScore, type Bar, type Note } from './parse';

export type Shape =
  | { k: 'glyph'; g: GlyphName; x: number; y: number }
  | { k: 'line'; x1: number; y1: number; x2: number; y2: number; w: number }
  | { k: 'beam'; x1: number; y1: number; x2: number; y2: number }
  | { k: 'dot'; x: number; y: number; r: number }
  | { k: 'arc'; x1: number; x2: number; y: number; up: boolean }
  | { k: 'text'; x: number; y: number; s: string; small?: boolean };
export interface Placed { note: Note; x: number; shapes: Shape[]; top: number; bottom: number }
export interface System { width: number; fixed: Shape[]; notes: Placed[]; top: number; bottom: number }

/** Dòng dưới cùng là nốt nào, và ký hiệu khóa đặt ở dòng mấy (tính từ 0). */
export const CLEFS: Record<Clef, { bottom: number; glyph: GlyphName; line: number; name: string }> = {
  sol: { bottom: 30, glyph: 'sol', line: 1, name: 'khóa Sol' },
  fa: { bottom: 18, glyph: 'fa', line: 3, name: 'khóa Fa' },
  alto: { bottom: 24, glyph: 'do', line: 2, name: 'khóa Đô dòng 3' },
  tenor: { bottom: 22, glyph: 'do', line: 3, name: 'khóa Đô dòng 4' },
};
const KEY_SHARP = [8, 5, 9, 6, 3, 7, 4], KEY_FLAT = [4, 7, 3, 6, 2, 5, 1]; // vị trí dấu hóa biểu ở khóa Sol, tính theo nửa khe
const SHARP_ORDER = [3, 0, 4, 1, 5, 2, 6];                                  // Fa Đô Sol Rê La Mi Si
const KEY_SHIFT: Record<Clef, number> = { sol: 0, fa: -2, alto: -1, tenor: 1 };
const NAMES = ['Đô', 'Rê', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
const SPACE: Record<number, number> = { 1: 40, 2: 30, 4: 22, 8: 16, 16: 13 };
const HEAD_W = 11.8, STEM = 34, BOTTOM = 40;

export const pitchName = (p: { step: number; alter: number }) => NAMES[p.step % 7] + (p.alter > 0 ? '#' : p.alter < 0 ? 'b' : '');

const keyAlter = (key: number, letter: number) => {
  const i = SHARP_ORDER.indexOf(letter);
  return key > 0 ? (i < key ? 1 : 0) : key < 0 ? (6 - i < -key ? -1 : 0) : 0;
};

export function layoutScore(spec: ScoreSpec, maxWidth: number): System[] {
  const clef = spec.clef ?? 'sol', key = spec.key ?? 0, bars = parseScore(spec);
  const y = (step: number) => BOTTOM - (step - CLEFS[clef].bottom) * 5;
  const meter = spec.time ? METERS[spec.time] : undefined;

  function head(first: boolean): { shapes: Shape[]; w: number } {
    const c = CLEFS[clef], shapes: Shape[] = [{ k: 'glyph', g: c.glyph, x: 6, y: BOTTOM - c.line * 10 }];
    let x = 40;
    for (let i = 0; i < Math.abs(key); i++) {
      const pos = (key > 0 ? KEY_SHARP : KEY_FLAT)[i] + KEY_SHIFT[clef];
      shapes.push({ k: 'glyph', g: key > 0 ? 'sharp' : 'flat', x, y: BOTTOM - pos * 5 }); x += 9.5;
    }
    if (key) x += 6;
    if (first && meter) {
      const rows = meter.sig.split('/'), widths = rows.map(r => [...r].reduce((s, d) => s + GLYPHS[`t${d}` as GlyphName].w, 0)), w = Math.max(...widths);
      rows.forEach((r, i) => { let dx = x + (w - widths[i]) / 2; for (const d of r) { const g = `t${d}` as GlyphName; shapes.push({ k: 'glyph', g, x: dx, y: i ? 30 : 10 }); dx += GLYPHS[g].w; } });
      x += w + 8;
    }
    return { shapes, w: x + 4 };
  }

  /** Đặt một ô nhịp bắt đầu từ x = 0. */
  function layBar(bar: Bar, alters: Map<number, number>): { notes: Placed[]; w: number; fixed: Shape[] } {
    let x = bar.start ? 18 : 8;
    const notes: Placed[] = [], fixed: Shape[] = [];
    if (bar.start) fixed.push({ k: 'line', x1: 2, y1: 0, x2: 2, y2: 40, w: 4 }, { k: 'line', x1: 7, y1: 0, x2: 7, y2: 40, w: 1.2 }, { k: 'dot', x: 12, y: 15, r: 2 }, { k: 'dot', x: 12, y: 25, r: 2 });
    for (const n of bar.notes) {
      const shapes: Shape[] = [], acc: Shape[] = [];
      for (const p of n.pitches) {
        const now = alters.get(p.step) ?? keyAlter(key, p.step % 7);
        if (now !== p.alter) { acc.push({ k: 'glyph', g: p.alter > 0 ? 'sharp' : p.alter < 0 ? 'flat' : 'natural', x: 0, y: y(p.step) }); alters.set(p.step, p.alter); }
      }
      if (acc.length) { x += 12; acc.forEach(a => { if (a.k === 'glyph') a.x = x - 12; }); shapes.push(...acc); }
      const label = n.label ?? (spec.names && n.pitches.length ? n.pitches.map(pitchName).join(' ') : '');
      const w = n.dur === 1 && !spec.heads ? 16.9 : HEAD_W, half = Math.max(0, label.length * 3.1 - w / 2);
      const prev = notes.at(-1), left = prev ? prev.x + 5.9 + (prev.note.label ?? (spec.names ? 'Sol' : '')).length * 3.1 + 5 : 0;
      x = Math.max(x, left + half);
      let top = 0, bottom = 40;
      if (n.pitches.length) {
        const g: GlyphName = spec.heads ? 'black' : n.dur === 1 ? 'whole' : n.dur === 2 ? 'half' : 'black';
        const ys = n.pitches.map(p => y(p.step)); let flip = false;
        n.pitches.forEach((p, i) => {
          // Hai nốt liền bậc trong hợp âm: đẩy nốt trên sang phải để không chồng nhau
          flip = i > 0 && p.step - n.pitches[i - 1].step === 1 && !flip;
          shapes.push({ k: 'glyph', g, x: x + (flip ? w - 1 : 0), y: ys[i] });
        });
        const lo = Math.max(...ys), hi = Math.min(...ys);
        for (let ly = 50; ly <= lo; ly += 10) shapes.push({ k: 'line', x1: x - 5, x2: x + w + 5, y1: ly, y2: ly, w: 1.3 });
        for (let ly = -10; ly >= hi; ly -= 10) shapes.push({ k: 'line', x1: x - 5, x2: x + w + 5, y1: ly, y2: ly, w: 1.3 });
        top = hi - 6; bottom = lo + 6;
        for (let d = 0; d < n.dots; d++) for (const yy of ys) shapes.push({ k: 'dot', x: x + w + 5 + d * 6, y: yy % 10 === 0 ? yy - 5 : yy, r: 2.1 });
      } else {
        const g = `r${n.dur}` as GlyphName;
        shapes.push({ k: 'glyph', g, x, y: n.dur === 1 ? 10 : 20 });
        for (let d = 0; d < n.dots; d++) shapes.push({ k: 'dot', x: x + 15 + d * 6, y: 15, r: 2.1 });
      }
      notes.push({ note: n, x, shapes, top, bottom });
      x += w + (spec.heads ? 18 : SPACE[n.dur]) + n.dots * 6;
    }
    const last = notes.at(-1);
    if (last) x = Math.max(x, last.x + 5.9 + (last.note.label ?? (spec.names ? 'Sol' : '')).length * 3.1 + 5);
    if (!spec.heads) stems(notes, meter?.group, fixed, bar, meter ? meter.unit * meter.beats.length : 0);
    return { notes, w: x, fixed };
  }

  // Ghép các ô nhịp vào từng dòng, hết chỗ thì xuống dòng
  const systems: System[] = [];
  let sys: System | null = null, carry = new Map<number, number>();
  bars.forEach((bar, bi) => {
    let laid = layBar(bar, new Map(carry));
    if (!sys || sys.width + laid.w > maxWidth) {
      const h = head(!systems.length);
      if (sys && sys.notes.length) laid = layBar(bar, new Map(carry));
      sys = { width: h.w, fixed: h.shapes, notes: [], top: -8, bottom: 48 };
      if (clef === 'sol') { sys.top = -17; sys.bottom = 58; } // khóa Sol cao hơn khuông
      systems.push(sys);
    }
    if (bar.end) carry = new Map();
    const dx = sys.width, s: System = sys;
    s.fixed.push(...laid.fixed.map(q => move(q, dx)));
    for (const n of laid.notes) { n.x += dx; n.shapes = n.shapes.map(q => move(q, dx)); s.notes.push(n); }
    s.width += laid.w;
    const x = s.width, v = (at: number, w: number): Shape => ({ k: 'line', x1: at, x2: at, y1: 0, y2: 40, w });
    if (bar.end === '|') s.fixed.push(v(x, 1.3));
    if (bar.end === '||') s.fixed.push(v(x - 4, 1.3), v(x, 1.3));
    if (bar.end === '|.' || bar.end === ':|') s.fixed.push(v(x - 5, 1.3), v(x, 4));
    if (bar.end === ':|') s.fixed.push({ k: 'dot', x: x - 10, y: 15, r: 2 }, { k: 'dot', x: x - 10, y: 25, r: 2 });
    if (bi === bars.length - 1) s.width += 2;
  });
  systems.forEach((s, i) => finish(s, systems[i + 1], spec.names));
  return systems;
}

function move(s: Shape, dx: number): Shape {
  if (s.k === 'glyph' || s.k === 'dot' || s.k === 'text') return { ...s, x: s.x + dx };
  return { ...s, x1: s.x1 + dx, x2: s.x2 + dx };
}

/** Đuôi nốt, móc, thanh nối và số 3 của chùm ba. */
function stems(notes: Placed[], group: number[] | undefined, fixed: Shape[], bar: Bar, cap: number) {
  const groups: Placed[][] = [], offset = cap > bar.ticks ? cap - bar.ticks : 0; // ô lấy đà: tính phách từ cuối ô
  const slot = (at: number) => {
    if (!group) return Math.floor(at / Q);
    let t = 0;
    for (let i = 0; i < 64; i++) { t += group[i % group.length]; if (at < t - 0.01) return i; }
    return 0;
  };
  let last: { g: Placed[]; slot: number } | null = null;
  for (const p of notes) {
    const n = p.note;
    if (!n.pitches.length || n.dur < 8) { last = null; if (n.pitches.length && n.dur > 1) groups.push([p]); continue; }
    const s = slot(n.at + offset);
    if (last && last.slot === s) last.g.push(p); else { last = { g: [p], slot: s }; groups.push(last.g); }
  }
  for (const g of groups) {
    const lo = Math.max(...g.map(p => p.bottom - 6)), hi = Math.min(...g.map(p => p.top + 6)), up = lo - 20 >= 20 - hi && lo + hi > 40;
    const sx = (p: Placed) => (up ? p.x + HEAD_W - 0.7 : p.x + 0.7);
    const near = (p: Placed) => (up ? p.bottom - 6 - 1.5 : p.top + 6 + 1.5), far = (p: Placed) => (up ? p.top + 6 : p.bottom - 6);
    if (g.length === 1) {
      const p = g[0], tip = up ? Math.min(far(p) - STEM, 20) : Math.max(far(p) + STEM, 20);
      p.shapes.push({ k: 'line', x1: sx(p), x2: sx(p), y1: near(p), y2: tip, w: 1.4 });
      if (p.note.dur >= 8) p.shapes.push({ k: 'glyph', g: `f${p.note.dur}${up ? 'u' : 'd'}` as GlyphName, x: sx(p) - 0.7, y: tip });
      if (up) p.top = tip; else p.bottom = tip;
      continue;
    }
    // Nhóm có thanh nối: thanh hơi nghiêng theo nốt đầu và nốt cuối
    const a = g[0], b = g[g.length - 1], slope = Math.max(-7, Math.min(7, (far(b) - far(a)) * 0.5)) / (b.x - a.x);
    const at = (p: Placed) => slope * (p.x - a.x);
    const base = up ? Math.min(...g.map(p => far(p) - 30 - at(p))) : Math.max(...g.map(p => far(p) + 30 - at(p)));
    const dir = up ? 1 : -1;
    g.forEach((p, i) => {
      const tip = base + at(p);
      p.shapes.push({ k: 'line', x1: sx(p), x2: sx(p), y1: near(p), y2: tip, w: 1.4 });
      if (up) p.top = tip - 2; else p.bottom = tip + 2;
      if (p.note.dur !== 16) return;
      const next = g[i + 1], prev = g[i - 1], y1 = tip + 7.5 * dir;
      if (next?.note.dur === 16) fixed.push({ k: 'beam', x1: sx(p) - 0.7, x2: sx(next) + 0.7, y1, y2: base + at(next) + 7.5 * dir });
      else if (prev?.note.dur !== 16) { const to = sx(p) + (prev ? -9 : 9); fixed.push({ k: 'beam', x1: Math.min(sx(p), to), x2: Math.max(sx(p), to), y1, y2: y1 }); }
    });
    fixed.push({ k: 'beam', x1: sx(a) - 0.7, x2: sx(b) + 0.7, y1: base, y2: base + at(b) });
  }
  // Số 3 đặt phía đuôi nốt
  for (const t of new Set(notes.map(p => p.note.tuplet).filter(Boolean))) {
    const g = notes.filter(p => p.note.tuplet === t), up = g.some(p => p.top < p.bottom - 14 && p.top < 14) || g.every(p => p.bottom <= 40);
    const x1 = g[0].x, x2 = g[g.length - 1].x + HEAD_W, yy = up ? Math.min(...g.map(p => p.top), 0) - 6 : Math.max(...g.map(p => p.bottom), 40) + 14;
    fixed.push({ k: 'text', x: (x1 + x2) / 2, y: yy, s: '3' });
    g.forEach(p => { if (up) p.top = Math.min(p.top, yy - 9); else p.bottom = Math.max(p.bottom, yy + 3); });
    const beamed = g.every(p => p.note.dur >= 8);
    if (!beamed) { const by = yy - 4, d = up ? 5 : -5, m = (x1 + x2) / 2;
      fixed.push({ k: 'line', x1, x2: m - 6, y1: by, y2: by, w: 1 }, { k: 'line', x1: m + 6, x2, y1: by, y2: by, w: 1 }, { k: 'line', x1, x2: x1, y1: by, y2: by + d, w: 1 }, { k: 'line', x1: x2, x2, y1: by, y2: by + d, w: 1 }); }
  }
}

/** Dấu nối, dấu luyến, dấu nhấn, mắt ngỗng, chữ bên dưới, rồi tính khung của dòng nhạc. */
function finish(s: System, after: System | undefined, names?: boolean) {
  s.notes.forEach((p, i) => {
    const n = p.note, next = s.notes[i + 1];
    const headLow = p.shapes.reduce((m, q) => (q.k === 'glyph' && (q.g === 'black' || q.g === 'half' || q.g === 'whole') ? Math.max(m, q.y) : m), -99);
    const under = p.top < headLow - 20 || n.dur === 1; // đuôi quay lên thì dấu nối nằm dưới
    const yy = under ? headLow + 7 : headLow - 7;
    if (n.tie) s.fixed.push({ k: 'arc', x1: p.x + 8, x2: next ? next.x + 4 : s.width - 4, y: yy, up: !under });
    if (n.slurStart) {
      const e = s.notes.findIndex((q, j) => j > i && q.note.slurEnd), end = s.notes[e < 0 ? s.notes.length - 1 : e], span = s.notes.slice(i, (e < 0 ? s.notes.length : e + 1));
      const y0 = Math.min(...span.map(q => q.top)) - 3;
      s.fixed.push({ k: 'arc', x1: p.x + 5, x2: end.x + 7, y: y0, up: true });
      s.top = Math.min(s.top, y0 - 14);
    }
    if (n.accent) { const ay = Math.min(p.top, 0) - 9; p.shapes.push({ k: 'glyph', g: 'accent', x: p.x - 1, y: ay }); p.top = ay - 8; }
    if (n.fermata) { const fy = Math.min(p.top, 0) - 6; p.shapes.push({ k: 'glyph', g: 'fermata', x: p.x - 6, y: fy }); p.top = fy - 14; }
  });
  s.top = Math.min(s.top, ...s.notes.map(p => p.top - 4));
  s.bottom = Math.max(s.bottom, ...s.notes.map(p => p.bottom + 6));
  if (after && s.notes.at(-1)?.note.tie && after.notes[0]) { const f = after.notes[0]; after.fixed.push({ k: 'arc', x1: f.x - 12, x2: f.x + 2, y: f.bottom + 1, up: false }); }
  if (names || s.notes.some(p => p.note.label)) {
    const ty = s.bottom + 12;
    for (const p of s.notes) {
      const label = p.note.label ?? (names && p.note.pitches.length ? p.note.pitches.map(pitchName).join(' ') : '');
      if (label) p.shapes.push({ k: 'text', x: p.x + (p.note.dur === 1 ? 7 : 5.9), y: ty, s: label, small: true });
    }
    s.bottom = ty + 6;
  }
}
