// Bàn mix: dựng đường tiếng cho từng nhạc cụ (tối sáng, nhún theo kick, to nhỏ, trái phải, vang, nhại) rồi gộp lại.
// Dùng chung cho nghe trực tiếp (AudioContext) và xuất file (OfflineAudioContext) nên nghe sao thì xuất ra vậy.
import { instOf } from '../../content/phoi-nhac/nhac-cu.ts';
import { sampleHit } from './file-rieng/bank.ts';
import { LANES, stepSec, type Note, type Song, type Track } from './song.ts';
import { findDrum, findHit } from './sounds.ts';
import { loudness, SIDE } from './stem.ts';
import { roomIR, SR, vinylNoise } from './synth.ts';

interface Strip { input: GainNode; tone: BiquadFilterNode; duck: GainNode; vol: GainNode; pan: StereoPannerNode; rev: GainNode; echo: GainNode }
/** Hai khúc liền nhau của file lặp chồng lên nhau bấy nhiêu giây để không nghe chỗ nối. */
export const SEAM = 0.004;
const HAT = LANES.indexOf('hat'), OHAT = LANES.indexOf('ohat'), KICK = LANES.indexOf('kick');
export const loudOf = (v: number) => (v / 100) ** 1.6 * 1.6;
const toneHz = (v: number) => 220 * 2 ** (v / 100 * 6.5);

export class Mixer {
  readonly ctx: BaseAudioContext; readonly out: GainNode;
  private strips = new Map<string, Strip>(); private rev: ConvolverNode; private delay: DelayNode; private vinyl: GainNode; private open = new Map<string, GainNode>(); private live = new Set<AudioBufferSourceNode>(); private loops = new Map<string, Map<AudioBufferSourceNode, GainNode>>();

  constructor(ctx: BaseAudioContext, dest: AudioNode, glue = true) {
    this.ctx = ctx; this.out = ctx.createGain(); this.out.gain.value = 0.62;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 2.2; comp.attack.value = 0.02; comp.release.value = 0.18; comp.knee.value = 10;
    if (glue) this.out.connect(comp).connect(dest); else this.out.connect(dest); // xuất từng nhạc cụ riêng thì không ép chung
    const [l, r] = roomIR(ctx.sampleRate), ir = ctx.createBuffer(2, l.length, ctx.sampleRate); ir.copyToChannel(l as Float32Array<ArrayBuffer>, 0); ir.copyToChannel(r as Float32Array<ArrayBuffer>, 1);
    this.rev = ctx.createConvolver(); this.rev.buffer = ir; const low = ctx.createBiquadFilter(); low.type = 'highpass'; low.frequency.value = 220; low.connect(this.rev).connect(this.out); this.revIn = low;
    this.delay = ctx.createDelay(2); const fb = ctx.createGain(), dark = ctx.createBiquadFilter(); fb.gain.value = 0.38; dark.type = 'lowpass'; dark.frequency.value = 3200;
    this.delay.connect(dark).connect(this.out); dark.connect(fb).connect(this.delay); dark.connect(low);
    this.vinyl = ctx.createGain(); this.vinyl.gain.value = 0; this.vinyl.connect(this.out);
  }
  private revIn: BiquadFilterNode; private hiss: AudioBufferSourceNode | null = null;

  private strip(id: string): Strip {
    let s = this.strips.get(id); if (s) return s; const c = this.ctx, g = () => c.createGain();
    s = { input: g(), tone: c.createBiquadFilter(), duck: g(), vol: g(), pan: c.createStereoPanner(), rev: g(), echo: g() }; s.tone.type = 'lowpass'; s.tone.Q.value = 0.5;
    s.input.connect(s.tone).connect(s.duck).connect(s.vol).connect(s.pan).connect(this.out); s.pan.connect(s.rev).connect(this.revIn); s.pan.connect(s.echo).connect(this.delay); this.strips.set(id, s); return s;
  }

  /** Đưa mọi nút chỉnh của bài vào bàn mix. only: chỉ cho nghe các nhạc cụ này. */
  set(s: Song, only?: string[] | null) {
    const solo = s.tracks.some(t => t.solo), at = this.ctx.currentTime, to = (p: AudioParam, v: number) => { if (at > 0) p.setTargetAtTime(v, at, 0.02); else p.value = v; };
    for (const t of s.tracks) {
      const x = this.strip(t.id), on = only ? only.includes(t.id) : !t.mute && (!solo || t.solo);
      to(x.vol.gain, on ? loudOf(t.vol) * instOf(t.inst).gain * (t.clip?.gain ?? 1) : 0); to(x.pan.pan, t.pan / 100); to(x.rev.gain, (t.rev / 100) ** 1.3 * 1.1); to(x.echo.gain, (t.echo / 100) ** 1.2 * 0.8); to(x.tone.frequency, Math.min(this.ctx.sampleRate / 2 - 100, toneHz(t.tone)));
    }
    to(this.delay.delayTime, Math.min(1.9, stepSec(s) * (s.spb === 16 ? 3 : 2))); to(this.vinyl.gain, only ? 0 : (s.vinyl / 100) * 0.5);
  }
  /** Bật tiếng đĩa than (nếu bài có dùng) từ lúc `when`. */
  startVinyl(when: number, skip = 0) {
    this.stopVinyl(); const b = this.ctx.createBufferSource(), x = vinylNoise(), buf = this.ctx.createBuffer(1, x.length, SR); buf.copyToChannel(x as Float32Array<ArrayBuffer>, 0);
    b.buffer = buf; b.loop = true; b.connect(this.vinyl); b.start(when, skip % 6); this.hiss = b;
  }
  stopVinyl() { try { this.hiss?.stop(); } catch { /* chưa kịp phát */ } this.hiss = null; }

  /** Kick vừa đánh lúc `when`: các nhạc cụ có bật Nhún theo kick thụt xuống rồi nổi lên lại. */
  pump(s: Song, when: number) {
    for (const t of s.tracks) if (t.duck > 0) { const g = this.strip(t.id).duck.gain, low = 1 - t.duck / 100 * 0.9; g.setTargetAtTime(low, when, 0.006); g.setTargetAtTime(1, when + 0.05, Math.min(0.11, 60 / s.bpm * 0.22)); }
  }

  /** Phát một dải đã trộn sẵn của nhạc cụ `id` từ đầu (dùng khi xuất file, xem stem.ts). */
  feed(id: string, chs: Float32Array[]) {
    const b = this.ctx.createBuffer(chs.length, chs[0].length, this.ctx.sampleRate), src = this.ctx.createBufferSource(); chs.forEach((c, i) => b.copyToChannel(c as Float32Array<ArrayBuffer>, i)); src.buffer = b; src.connect(this.strip(id).input); src.start(0);
  }
  /** Chơi một nốt vào giờ `when`, dài `dur` giây. */
  play(s: Song, t: Track, n: Note, when: number, dur: number) {
    const drum = t.kind === 'drum', info = instOf(t.inst), hit = t.clip ? sampleHit(t.clip) : drum ? findDrum(t.inst, n[2]) : findHit(t.inst, n[2]); if (!hit) return;
    const c = this.ctx, src = c.createBufferSource(), env = c.createGain(), lane = drum ? LANES[n[2]] : '', x = this.strip(t.id), loud = loudness(n[3]); let end: AudioNode = x.input;
    src.buffer = hit.buf; const rate = drum ? 1 : 2 ** ((n[2] - (hit.k as number)) / 12); src.playbackRate.setValueAtTime(rate, when); if (t.clip?.full) dur = hit.len / rate;
    if (n[4]) { const a = when + dur * 0.35; src.playbackRate.setValueAtTime(rate, a); src.playbackRate.exponentialRampToValueAtTime(rate * 2 ** (n[4] / 12), a + Math.min(0.16, dur * 0.4)); }
    if (SIDE[lane]) { const p = c.createStereoPanner(); p.pan.value = SIDE[lane]; p.connect(x.input); end = p; }
    env.gain.setValueAtTime(loud, when); src.connect(env).connect(end);
    if (drum) {
      if (n[2] === HAT || n[2] === OHAT) { this.open.get(t.id)?.gain.setTargetAtTime(0, when, 0.012); if (n[2] === OHAT) this.open.set(t.id, env); else this.open.delete(t.id); } // chập đóng thì tắt tiếng chập mở
      if (n[2] === KICK) this.pump(s, when);
      src.start(when, hit.at, hit.len);
    } else {
      const off = when + dur, long = info.rel * 5; if (hit.loop) { src.loop = true; [src.loopStart, src.loopEnd] = hit.loop; }
      env.gain.setValueAtTime(loud, off); env.gain.setTargetAtTime(0, off, info.rel);
      if (hit.loop) { src.start(when, hit.at); src.stop(off + long); } else { src.start(when, hit.at, hit.len); src.stop(off + long); }
    }
    this.live.add(src); src.onended = () => { this.live.delete(src); env.disconnect(); if (end !== x.input) end.disconnect(); };
  }
  /** Phát một khúc của file lặp: bắt đầu ở giây `skip` của file, dài `dur` giây. more: phía sau còn tiếng, nên vuốt đuôi để nối liền khúc kế. */
  loop(id: string, buf: AudioBuffer, when: number, skip: number, dur: number, more: boolean) {
    const c = this.ctx, late = Math.max(0, c.currentTime - when), at = when + late, from = skip + late, len = Math.min(dur - late, buf.duration - from); if (len <= 0.01) return;
    const src = c.createBufferSource(), g = c.createGain(), end = at + len; src.buffer = buf; g.gain.setValueAtTime(from > 0 ? 0 : 1, at); if (from > 0) g.gain.linearRampToValueAtTime(1, at + SEAM);
    if (more) { g.gain.setValueAtTime(1, end); g.gain.linearRampToValueAtTime(0, end + SEAM); } src.connect(g).connect(this.strip(id).input); src.start(at, from, len + (more ? SEAM : 0));
    const all = this.loops.get(id) ?? new Map<AudioBufferSourceNode, GainNode>(); this.loops.set(id, all); all.set(src, g); src.onended = () => { all.delete(src); g.disconnect(); };
  }
  /** Ngắt file lặp của một nhạc cụ, hoặc của mọi nhạc cụ. */
  cutLoops(id?: string) {
    const c = this.ctx.currentTime; for (const [k, all] of this.loops) if (id == null || k === id) { all.forEach((g, src) => { g.gain.cancelScheduledValues(c); g.gain.setTargetAtTime(0, c, 0.006); try { src.stop(c + 0.04); } catch { /* đã dừng */ } }); this.loops.delete(k); }
  }
  /** Tắt mọi nốt đang vang hoặc đã hẹn giờ. */
  hush() {
    const c = this.ctx.currentTime; this.live.forEach(s => { try { s.stop(c + 0.03); } catch { /* đã dừng */ } }); this.live.clear(); this.open.clear(); this.cutLoops(); this.stopVinyl();
    this.strips.forEach(x => { x.duck.gain.cancelScheduledValues(c); x.duck.gain.setTargetAtTime(1, c, 0.02); });
  }
}
