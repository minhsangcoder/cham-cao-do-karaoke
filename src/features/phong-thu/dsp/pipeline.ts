// Cả quy trình xử lý giọng, không dính tới giao diện: nghe bản thu một lần (analyze), làm sạch, đóng tune, cân độ to, xuất bản mix.
import { filter, coef } from '../../../lib/dsp/biquad.ts';
import type { Guide } from '../../../lib/f0/rate.ts';
import type { Chain } from './chain.ts';
import { declick } from './declick.ts';
import { denoise, noiseProfile } from './denoise.ts';
import { Limiter } from '../../../lib/dsp/dynamics.ts';
import { Engine } from './engine.ts';
import { SING, duckGaps, findZones, type Zones } from './gaps.ts';
import { lufs, truePeak } from '../../../lib/dsp/loudness.ts';
import { HOP, trackPitch, type Track } from './pitch.ts';
import { shiftPitch } from './psola.ts';
import { segment, type VNote } from './segment.ts';
import { toneOf, type Tone } from './tone.ts';
import { globalShift, meanError, pickTargets, retune, type Harmony, type TuneShape } from './tune.ts';

export type Prog = (p: number) => void;
export interface Heard {
  track: Track; notes: VNote[]; zones: Zones; tone: Tone;
  lufs: number | null; clip: number;   // clip: phần nghìn số mẫu bị cắt đỉnh (thu quá to)
  snr: number;                         // giọng to hơn tiếng ồn nền bao nhiêu dB
}

export function analyze(x: Float32Array, sr: number, onProg?: Prog, guide?: Guide | null): Heard {
  const track = trackPitch(x, sr, p => onProg?.(p * 0.9), guide), notes = segment(track), zones = findZones(x, sr, track);
  let top = 0, c = 0; for (const v of x) { const a = Math.abs(v); if (a > top) top = a; }
  if (top > 0.9) for (let i = 1; i < x.length; i++) if (Math.abs(x[i]) > top * 0.995 && Math.abs(x[i - 1]) > top * 0.995) c++;
  return { track, notes, zones, tone: toneOf(x, sr, f => zones.kind[f] === SING), lufs: lufs([x], sr), clip: 1000 * c / x.length, snr: zones.loud - zones.floor };
}

export interface CleanLevels { noise: number; click: number; breath: number }
/** Bước bỏ tiếng tách làm lâu mà ít đổi, nên giữ lại để kéo thanh Giảm ồn cho nhanh. Đổi giọng thì bỏ đi. */
export interface Memo { click: number; out: Float32Array; count: number }
/** Làm sạch: cắt ù, bỏ tiếng tách, giảm ồn, hạ tiếng thở và khoảng nghỉ. */
export function clean(x: Float32Array, sr: number, h: Heard, c: CleanLevels, memo: Memo | null, onProg?: Prog) {
  const d = memo?.click === c.click ? memo : { click: c.click, ...declick(filter(x, coef('hp', 65, sr, 0.54), coef('hp', 65, sr, 1.31)), sr, c.click) }; onProg?.(0.3);
  const y = c.noise > 0 ? denoise(d.out, noiseProfile(d.out, sr, h.zones.quiet), c.noise, p => onProg?.(0.35 + 0.6 * p)) : d.out;
  return { out: duckGaps(y, sr, h.zones, c.breath, Math.max(c.click, c.noise * 0.6)), clicks: d.count, memo: d };
}

/** pins: nốt người dùng tự đặt (số MIDI) hoặc 'giu' là để nguyên. tuning: dây đàn của nhạc lệch chuẩn A440 bao nhiêu nửa cung. */
export type Pins = Record<number, number | 'giu'>;
export interface TuneJob { scale: boolean[]; shape: TuneShape; harmony: Harmony | null; pins: Pins; tuning: number }
export interface Tuned { line: Float32Array; targets: (number | null)[]; shift: number; before: number; after: number }

/** Lập đường cao độ mới. */
export function planTune(h: Heard, j: TuneJob): Tuned {
  const notes = h.notes.map(v => ({ ...v, center: v.center - j.tuning })), shift = globalShift(notes, j.scale, j.harmony), auto = pickTargets(notes, j.scale, shift, j.harmony);
  const targets = auto.map((t, i) => { const p = j.pins[i]; return p === 'giu' ? null : (p ?? t) + j.tuning; });
  const line = retune(h.track, h.notes, targets, j.shape, shift);
  return { line, targets, shift, before: meanError(h.track.midi, h.notes, targets), after: meanError(line, h.notes, targets) };
}
export const renderTune = (x: Float32Array, sr: number, h: Heard, t: Tuned, onProg?: Prog) => shiftPitch(x, sr, h.track.midi, t.line, onProg);

const BLOCK = 4096;
/** Chạy bàn mix trên mảng có sẵn, bỏ phần trễ của bộ chặn đỉnh. */
export function run(c: Chain, sr: number, voice: Float32Array, raw: Float32Array | null, bl: Float32Array | null, br: Float32Array | null, n: number, onProg?: Prog): [Float32Array, Float32Array] {
  const e = new Engine(sr, c), L = new Float32Array(n), R = new Float32Array(n), N = n + e.latency, tl = new Float32Array(BLOCK), tr = new Float32Array(BLOCK), vb = new Float32Array(BLOCK), rb = new Float32Array(BLOCK), lb = new Float32Array(BLOCK), r2 = new Float32Array(BLOCK);
  const grab = (src: Float32Array | null, buf: Float32Array, o: number) => { buf.fill(0); if (src && o < src.length) buf.set(src.subarray(o, Math.min(src.length, o + BLOCK))); return buf; };
  for (let o = 0; o < N; o += BLOCK) {
    const m = Math.min(BLOCK, N - o); e.process(grab(voice, vb, o), raw && grab(raw, rb, o), bl && grab(bl, lb, o), br && grab(br, r2, o), tl, tr, m);
    for (let i = 0; i < m; i++) { const g = o + i - e.latency; if (g >= 0) { L[g] = tl[i]; R[g] = tr[i]; } }
    if (o % (BLOCK * 64) === 0) onProg?.(o / N);
  }
  return [L, R];
}

/** Đoạn mẫu để cân độ to: giọng đã xử lý, giọng gốc và nhạc nền ở cùng chỗ. */
export interface Sample { voice: Float32Array; raw: Float32Array; bl: Float32Array | null; br: Float32Array | null }
export interface Gains { voice: number; raw: number; beat: number }
export const TRIM = -20; // mức LUFS chuẩn của giọng và nhạc trước khi vào bàn mix
const toTrim = (l: number | null) => l == null ? 1 : Math.min(30, Math.pow(10, (TRIM - l) / 20));

export const trims = (s: Sample, sr: number): Gains => ({ voice: toTrim(lufs([s.voice], sr)), raw: toTrim(lufs([s.raw], sr)), beat: s.bl && s.br ? toTrim(lufs([s.bl, s.br], sr)) : 1 });

/** Tìm mức giọng sau EQ, nén (giữ đúng tương quan với nhạc) và mức cuối để bản mix ra đúng `target` LUFS. make(level, out) dựng lại bàn mix. */
export function balance(s: Sample, sr: number, make: (level: number, out: number) => Chain, target: number): { level: number; out: number } {
  const n = s.voice.length, dry = { ...make(1, 1), solo: 1, reverb: 0, echo: 0, double: 0, tilt: 0, glue: 0, width: 1, ceiling: 100, bypass: 0 };
  const lv = lufs(run({ ...dry, level: 1 }, sr, s.voice, null, null, null, n), sr), level = lv == null ? 1 : Math.min(8, Math.pow(10, (TRIM - lv) / 20));
  const mix = lufs(run({ ...make(level, 1), ceiling: 100, solo: 0, bypass: 0 }, sr, s.voice, null, s.bl, s.br, n), sr);
  return { level, out: mix == null ? 1 : Math.min(40, Math.pow(10, (target - mix) / 20)) };
}

/** Nhân độ to rồi chặn đỉnh, ghi vào mảng mới. */
function limit([l, r]: [Float32Array, Float32Array], sr: number, gain: number, ceil: number): [Float32Array, Float32Array] {
  const lim = new Limiter(sr), n = l.length, L = new Float32Array(n), R = new Float32Array(n), x = new Float64Array(BLOCK), y = new Float64Array(BLOCK), d = lim.delay;
  for (let o = 0; o < n + d; o += BLOCK) {
    for (let i = 0; i < BLOCK; i++) { const g = o + i; x[i] = g < n ? l[g] * gain : 0; y[i] = g < n ? r[g] * gain : 0; }
    lim.block(x, y, BLOCK, ceil);
    for (let i = 0; i < BLOCK; i++) { const g = o + i - d; if (g >= 0 && g < n) { L[g] = x[i]; R[g] = y[i]; } }
  }
  return [L, R];
}

/** Xuất bản mix hoàn chỉnh. Có `target` thì chỉnh lại độ to vài lượt cho đúng, dù bộ chặn đỉnh đã ép bớt. */
export function master(c: Chain, sr: number, voice: Float32Array, bl: Float32Array | null, br: Float32Array | null, n: number, target: number | null, onProg?: Prog) {
  const mix = run({ ...c, out: 1, ceiling: 100 }, sr, voice, null, bl, br, n, p => onProg?.(p * 0.85));
  let out = c.out, res = limit(mix, sr, out, c.ceiling), l = lufs(res, sr);
  for (let k = 0; k < 2 && target != null && l != null && Math.abs(target - l) > 0.2; k++) { out *= Math.pow(10, Math.max(-12, Math.min(12, (target - l) * 1.1)) / 20); res = limit(mix, sr, out, c.ceiling); l = lufs(res, sr); onProg?.(0.9 + 0.05 * k); }
  return { l: res[0], r: res[1], lufs: l, peak: truePeak(res) };
}
export { HOP };
