/// <reference lib="webworker" />
// Phần tính nặng của Phòng thu, chạy trong Web Worker để giao diện không đơ: nghe bản thu, căn nhịp, làm sạch, đóng tune, cân độ to, xuất bản mix.
// Trang gọi các hàm ở đây qua bridge.ts.
import { guideHere } from '../../lib/f0/load.ts';
import { detectKeys, scaleOf, type Key } from '../../lib/key';
import { spectra } from '../../lib/spectrum';
import { detectTempo } from '../../lib/tempo';
import { findOffset, searchOffset } from './dsp/align.ts';
import { decimate } from './dsp/pitch.ts';
import { analyze, balance, clean, master, planTune, renderTune, run, trims, type CleanLevels, type Heard, type Memo, type Pins, type Prog, type Tuned } from './dsp/pipeline.ts';
import { HOP } from './dsp/pitch.ts';
import { tuningOf } from './dsp/segment.ts';
import { shapeOf } from './dsp/tune.ts';
import { toChain, type Levels, type Settings, type Tune } from './settings.ts';

export const SR = 48000;
const LOW = SR / 2, WIN = 3; // nhạc nền giữ ở 24 kHz để phân tích; WIN: giây mỗi đoạn mẫu cân độ to
const cut = (x: Float32Array, from: number, n: number) => { const o = new Float32Array(n), a = Math.max(0, from); if (a < x.length && from + n > 0) o.set(x.subarray(a, Math.min(x.length, from + n)), a - from); return o; };

interface Scene { at: number; from: number; chroma: Float32Array[]; hop: number; key: Key; bpm: number | null; tuning: number }
let x: Float32Array = new Float32Array(0), heard: Heard | null = null, beat: Float32Array | null = null, scene: Scene | null = null;
let cleaned: { key: string; out: Float32Array; clicks: number } = { key: '', out: x, clicks: 0 }, wet: Float32Array = x, memo: Memo | null = null;

/** Nghe đoạn nhạc ở chỗ có giọng: các nốt đang vang, tông, nhịp. Không có nhạc thì đoán tông từ chính giọng hát. */
async function hear(at: number): Promise<Scene> {
  if (scene && (!beat || Math.abs(scene.at - at) < 3)) return scene;
  const dur = x.length / SR, w = new Array<number>(12).fill(0), from = Math.max(0, at - 4), part = beat && beat.slice(Math.floor(from * LOW), Math.max(0, Math.ceil((at + dur + 4) * LOW)));
  if (part && part.length > LOW * 3) {
    const sp = await spectra(part, LOW), t = detectTempo(sp.onset, sp.onsetHop); for (const c of sp.chroma) for (let i = 0; i < 12; i++) w[i] += c[i];
    return scene = { at, from, chroma: sp.chroma, hop: sp.chromaHop, key: detectKeys(w)[0], bpm: t.bpm || null, tuning: Math.abs(sp.tuning) > 5 ? sp.tuning / 100 : 0 };
  }
  const off = tuningOf(heard!.track.midi); for (const n of heard!.notes) w[(((Math.round(n.center - off)) % 12) + 12) % 12] += n.weight;
  return scene = { at, from: 0, chroma: [], hop: 1, key: detectKeys(w)[0], bpm: null, tuning: 0 };
}

export interface VoiceInfo { midi: Float32Array; notes: Heard['notes']; tone: Heard['tone']; snr: number; clip: number; first: number }
export interface Job { at: number; clean: CleanLevels | null; tune: Tune; pins: Pins }
export interface Processed { wet: Float32Array; tuned: Tuned; clicks: number; key: Key; bpm: number | null; tuning: number }

const api = {
  async voice(a: { x: Float32Array; model: string }, prog: Prog): Promise<VoiceInfo> {
    const guide = await guideHere(a.model, a.x, SR, p => prog(p * 0.6)); x = a.x; scene = memo = null; cleaned.key = ''; heard = analyze(x, SR, p => prog(0.6 + p * 0.4), guide);
    const first = heard.notes.find(n => n.weight > 0.1) ?? heard.notes[0];
    return { midi: heard.track.midi, notes: heard.notes, tone: heard.tone, snr: heard.snr, clip: heard.clip, first: first ? first.a * HOP : 0 };
  },
  /** Nhạc nền đã gộp mono. */
  beat(a: { x: Float32Array | null }) { beat = a.x && decimate(a.x, 2, SR); scene = null; },
  /** Tìm chỗ giọng bắt đầu trên nhạc. hint: giây ước chừng, null là dò cả bài. */
  align({ hint }: { hint: number | null }, prog: Prog) {
    if (!beat) return null;
    const v = decimate(x, 2, SR); if (hint == null) return searchOffset(beat, v, LOW, (heard!.notes[0]?.a ?? 0) * HOP, prog);
    const from = hint - 6, r = findOffset(cut(beat, Math.round(from * LOW), v.length + 12 * LOW), v, LOW, 6); return r && { ...r, at: r.at + from };
  },
  async process(j: Job, prog: Prog): Promise<Processed> {
    const h = heard!, sc = await hear(j.at), ck = JSON.stringify(j.clean);
    if (cleaned.key !== ck) { const c = j.clean ? clean(x, SR, h, j.clean, memo, p => prog(p * 0.6)) : null; memo = c?.memo ?? memo; cleaned = { key: ck, out: c?.out ?? x, clicks: c?.clicks ?? 0 }; }
    const t = j.tune, tones = t.tonic < 0 ? sc.key.scale : scaleOf(t.tonic, t.minor), scale = Array.from({ length: 12 }, (_, i) => tones.includes(i) && !t.off.includes(i));
    const base = shapeOf(t.amount), shape = { strength: base.strength, flat: t.flat == null ? base.flat : t.flat / 100, speed: t.speed ?? base.speed };
    const tuned = planTune(h, { scale, shape, pins: j.pins, tuning: sc.tuning, harmony: sc.chroma.length ? { chroma: sc.chroma, hop: sc.hop, at: j.at - sc.from } : null });
    const out = t.on ? renderTune(cleaned.out, SR, h, tuned, p => prog(0.6 + p * 0.4)) : cleaned.out;
    wet = out; return { wet: out.slice(), tuned, clicks: cleaned.clicks, key: sc.key, bpm: sc.bpm, tuning: sc.tuning };
  },
  /** Cân độ to trên vài đoạn mẫu. wins: chỗ bắt đầu mỗi đoạn trong giọng, bl/br: nhạc nền ở đúng các đoạn đó, nối liền nhau. */
  balance({ s, wins, bl, br }: { s: Settings; wins: number[]; bl: Float32Array | null; br: Float32Array | null }): Levels {
    const n = WIN * SR, join = (src: Float32Array) => { const o = new Float32Array(wins.length * n); wins.forEach((w, i) => o.set(cut(src, w, n), i * n)); return o; };
    const smp = { voice: join(wet), raw: join(x), bl, br }, g = trims(smp, SR);
    return { ...g, ...balance(smp, SR, (level, out) => toChain(s, heard!.tone, scene?.bpm ?? null, { ...g, level, out }, { raw: false, solo: false }), s.master.loud) };
  },
  /** Xuất bản mix (hoặc chỉ giọng). skip: giọng vào sau đầu đoạn xuất bao nhiêu mẫu. fade: giây nhạc nhỏ dần ở đầu và cuối. */
  render({ s, lv, skip, n, bl, br, only, fade }: { s: Settings; lv: Levels; skip: number; n: number; bl: Float32Array | null; br: Float32Array | null; only: boolean; fade: [number, number] }, prog: Prog) {
    const c = toChain(s, heard!.tone, scene?.bpm ?? null, lv, { raw: false, solo: only }), v = cut(wet, -skip, n);
    if (only) {
      const [l, r] = run({ ...c, out: 1, ceiling: 100, tilt: 0, glue: 0, width: 1 }, SR, v, null, null, null, n, prog); let top = 1e-6;
      for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(l[i]), Math.abs(r[i])); const g = 0.7 / top; for (let i = 0; i < n; i++) { l[i] *= g; r[i] *= g; }
      return { l, r, lufs: null, peak: 20 * Math.log10(0.7) };
    }
    for (const b of [bl, br]) if (b) for (const [k, f] of fade.entries()) { const m = Math.min(n, Math.round(f * SR)); for (let i = 0; i < m; i++) b[k ? n - 1 - i : i] *= i / m; }
    return master(c, SR, v, bl, br, n, s.master.on ? s.master.loud : null, prog);
  },
};
export type Api = typeof api;

let queue = Promise.resolve();
self.onmessage = (e: MessageEvent<{ id: number; name: keyof Api; arg: never }>) => {
  const { id, name, arg } = e.data, post = (m: object, t: Transferable[] = []) => (self as unknown as DedicatedWorkerGlobalScope).postMessage({ id, ...m }, t);
  queue = queue.then(async () => {
    try {
      const out = await (api[name] as (a: never, p: Prog) => unknown)(arg, p => post({ p })), t: Transferable[] = [];
      if (out && typeof out === 'object') { if ('wet' in out) t.push((out.wet as Float32Array).buffer); if ('l' in out && 'r' in out) t.push((out.l as Float32Array).buffer, (out.r as Float32Array).buffer); }
      post({ out }, t);
    } catch (err) { post({ err: (err as Error).message || String(err) }); }
  });
};
